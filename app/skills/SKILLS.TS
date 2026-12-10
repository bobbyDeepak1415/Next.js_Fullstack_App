export  type Skill={
    id:string,
    name:string,
    description:string,
    category:string,
    createdAt:string,
    updatedAt:string
}


export let SKILLS:Skill[]=[
    {
    id:"1",
    name:"Skill 1",
    description:"DESCRIPTION 1",
    category:"category 1",
    createdAt:"26/12/9",
    updatedAt:"26/12/9"
},
{
    id:"2",
    name:"skill 2",
    description:"description 2",
    category:"category 2",
    createdAt:"26/12/10",
    updatedAt:"26/12/10"
}
]


export async function getSkills(){
    return [...SKILLS]
}

export async function addSkill(skill:Skill){

    await new Promise((resolve)=>setInterval(resolve,3000))

    SKILLS=[...SKILLS,skill]

    console.log("Skills updated",SKILLS)

    return getSkills()

}