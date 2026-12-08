export type Member = { id:string; name:string; designation:string; short:string; suggestedTeams:string[]; accessRole:'founder'|'admin'|'hod'|'member'; hodTeams:string[] };
export const departments = ['Kernel Development','Driver Development','Desktop Environment','UI/UX Design','AI Integration','Voice Assistant','Default Applications','Web Services & Cloud','Security','Testing & QA','Research & Innovation','Documentation'] as const;
export const members: Member[] = [
{id:'GTX-01',name:'Atharv A. Tiware',designation:'Founder',short:'Founder',suggestedTeams:[],accessRole:'founder',hodTeams:[]},
{id:'GTX-02',name:'Dhruvesh S Chavan',designation:'Chief Executive Officer',short:'CEO',suggestedTeams:[],accessRole:'member',hodTeams:[]},
{id:'GTX-03',name:'Rajat Pandey',designation:'Co-Founder, Admin',short:'—',suggestedTeams:[],accessRole:'admin',hodTeams:[]},
{id:'GTX-04',name:'Yash Raj',designation:'Chief Operating Officer, HOD of Web Development, HOD Website (mintbugos.in)',short:'COO',suggestedTeams:['Web Services & Cloud'],accessRole:'hod',hodTeams:['Web Services & Cloud']},
{id:'GTX-05',name:'Abhay Kushwaha',designation:'Technical Program Manager, HOD of Project, HOD Default App, Admin',short:'TPM',suggestedTeams:['Default Applications'],accessRole:'hod',hodTeams:['Default Applications']},
{id:'GTX-06',name:'Sai Advik',designation:'Engineering Manager, Machine Learning, HOD of AI & ML',short:'EM (ML)',suggestedTeams:['AI Integration'],accessRole:'hod',hodTeams:['AI Integration']},
{id:'GTX-07',name:'Atharv',designation:'Head of Research, Music Player Developer',short:'—',suggestedTeams:['Research & Innovation','Default Applications'],accessRole:'hod',hodTeams:['Research & Innovation']},
{id:'GTX-08',name:'Nandela Sampreeth Reddy',designation:'UI Designer, HOD Hiring & Recruiting, HOD Contact Team, HR Manager, Documentation Manager',short:'UI',suggestedTeams:['UI/UX Design','Documentation'],accessRole:'hod',hodTeams:['Documentation']},
{id:'GTX-09',name:'Aniket',designation:'UX Design Manager, HOD UI & UX Designing',short:'UX Manager',suggestedTeams:['UI/UX Design'],accessRole:'hod',hodTeams:['UI/UX Design']},
{id:'GTX-10',name:'Ashwin',designation:'Software Engineering Manager, HOD Coding Department, Admin',short:'SEM',suggestedTeams:[],accessRole:'admin',hodTeams:[]},
{id:'GTX-11',name:'Pique Media',designation:'Head of Marketing',short:'—',suggestedTeams:[],accessRole:'member',hodTeams:[]},
{id:'GTX-12',name:'Aditya Saha',designation:'Software Engineer, Operating Systems',short:'SWE',suggestedTeams:['Kernel Development'],accessRole:'member',hodTeams:[]},
{id:'GTX-13',name:'Anmol Tiwari',designation:'Machine Learning Engineer, AI Application Developer',short:'MLE',suggestedTeams:['AI Integration'],accessRole:'member',hodTeams:[]},
{id:'GTX-14',name:'Chaitanya Mahendra Yendhe',designation:'Systems Software Engineer, Drivers, HOD Mechanical Group',short:'SWE',suggestedTeams:['Driver Development'],accessRole:'member',hodTeams:[]},
{id:'GTX-15',name:'Delvin Antony Cabral',designation:'Software Engineer, 3D Designing Software',short:'SWE',suggestedTeams:['Desktop Environment'],accessRole:'member',hodTeams:[]},
{id:'GTX-16',name:'Muhammed Rasil CM',designation:'Game Developer, Browser Game Developer',short:'Game Dev',suggestedTeams:['Default Applications'],accessRole:'member',hodTeams:[]},
{id:'GTX-17',name:'Kaushik Patel',designation:'Software Engineer',short:'SWE',suggestedTeams:[],accessRole:'member',hodTeams:[]},
{id:'GTX-18',name:'Kishore Kumar',designation:'Software Engineer',short:'SWE',suggestedTeams:[],accessRole:'member',hodTeams:[]},
{id:'GTX-19',name:'Bimwit Ghosh',designation:'Software Engineer',short:'SWE',suggestedTeams:[],accessRole:'member',hodTeams:[]},
{id:'GTX-20',name:'Chetan Mulagi',designation:'Software Engineer, Programming Team',short:'SWE',suggestedTeams:[],accessRole:'member',hodTeams:[]},
{id:'GTX-21',name:'Sriram Naidu',designation:'Software Engineer, Coder',short:'SWE',suggestedTeams:[],accessRole:'member',hodTeams:[]},
{id:'GTX-22',name:'Akshan',designation:'UI & UX Department, Head of Boot Animations Team, Admin',short:'UI/UX',suggestedTeams:['UI/UX Design','Desktop Environment'],accessRole:'admin',hodTeams:[]},
{id:'GTX-23',name:'Sandeep Kumar',designation:'Application Developer',short:'App Dev',suggestedTeams:['Default Applications'],accessRole:'member',hodTeams:[]}
];
