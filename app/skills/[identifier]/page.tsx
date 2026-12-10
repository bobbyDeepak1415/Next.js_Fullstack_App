

import {getSkills, Skill, SKILLS} from '@/app/skills/SKILLS'
import { useParams } from 'next/navigation';



type SkillsPageProps={
  params:{
    identifier:string
  }
}


export default async function SkillsPage({params}:SkillsPageProps) {

  

  const skills=await getSkills()
const skill=skills.find((skill)=>skill.id===params.identifier)  
  
  
  console.log("skills detail page,skill found: ",skill)

  
    if(!skill){
      return <h2>Skill not found</h2>
    } 

    return (
    <article>
      <h1>{skill?.name}</h1>
<p>{skill?.description}</p>
<p>{skill?.category}</p>
<p>{skill?.createdAt}</p>
<p>{skill?.updatedAt}</p>

      
    </article>
    )
}

