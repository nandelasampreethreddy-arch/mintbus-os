import {redirect} from 'next/navigation';
import {serverSupabase} from '@/lib/supabase';
import {members} from '@/lib/members';
import ChatClient from '@/components/chat-client';

export default async function ChatPage(){
 const s=await serverSupabase();
 const {data:{user}}=await s.auth.getUser();
 if(!user) redirect('/login');
 const {data:profile}=await s.from('member_profiles').select('employee_id,full_name,access_role,hod_teams,primary_team,secondary_team').eq('auth_user_id',user.id).single();
 if(!profile) redirect('/login');
 const founder=profile.access_role==='founder';
 const hod=profile.access_role==='hod';
 const managedTeams:string[] = profile.hod_teams||[];
 const visibleTeamMembers=members.filter(m=>m.id!==profile.employee_id && m.suggestedTeams.some(t=>managedTeams.includes(t)));
 let allowed = founder ? members.filter(m=>m.id!==profile.employee_id) : hod ? [...members.filter(m=>m.id!==profile.employee_id&&(m.accessRole==='founder'||m.accessRole==='hod'||m.id==='GTX-05'||m.id==='GTX-08')), ...visibleTeamMembers] : members.filter(m=>m.id!==profile.employee_id&&(m.accessRole==='founder'||m.accessRole==='hod'||m.id==='GTX-05'||m.id==='GTX-08'));
 allowed=[...new Map(allowed.map(m=>[m.id,m])).values()];
 let query=s.from('chat_messages').select('*').order('created_at',{ascending:true}).limit(1000);
 if(!founder) query=query.or(`sender_employee_id.eq.${profile.employee_id},recipient_employee_id.eq.${profile.employee_id}`);
 const {data:messages}=await query;
 return <ChatClient profile={profile} contacts={allowed.map(m=>({id:m.id,name:m.name,designation:m.designation,role:m.id==='GTX-08'?'Recruitment & Contact HOD':m.id==='GTX-05'?'Project Manager':m.accessRole==='founder'?'Founder':m.accessRole==='hod'?'HOD':'Team member'}))} initialMessages={messages||[]}/>;
}
