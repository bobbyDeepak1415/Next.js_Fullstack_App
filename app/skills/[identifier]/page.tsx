
'use client'

import {Skill, SKILLS} from '@/app/skills/SKILLS'
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';





export default function SkillsPage() {

  const params = useParams<{ identifier: string}>()
  const [skills,setSkills]=useState(SKILLS)
  const [skill,setSkill]=useState<Skill | null>(null)
  
  
  useEffect(()=>{
    const skill=SKILLS.find((skill)=>skill.id===params.identifier)
if(skill){

  setSkill(skill)
}
  },[params.identifier])
  
  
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

