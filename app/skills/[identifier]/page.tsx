import React, { Suspense } from 'react'

import {SKILLS} from '@/app/skills/SKILLS'


type SkillsPageParams={
    params:Promise<{identifier:string}>
}



async function Skilldetails({params}:SkillsPageParams) {
  
   const {identifier}=await params

    const skill=SKILLS.find((skill)=>skill.id===identifier)
  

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


export default async function SkillsPage({params}:SkillsPageParams) {
  return (
    <Suspense fallback={<p>Loading skills</p>}>
      <Skilldetails params={params}/>
    </Suspense>
   
  )
}

