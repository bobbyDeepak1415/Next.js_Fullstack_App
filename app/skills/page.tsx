import React from 'react'
import { getSkills, SKILLS } from './SKILLS'
import Link from 'next/link'

export default async function SkillsPage() {
  


  const skills= await getSkills()
  
  return (
    <section>
      <h1>Skills page:</h1>
      <Link href='/skills/create'>Create Skill</Link>

<ul>
  {skills.map((skill)=>(
    <li key={skill.id}>

      <Link href={`/skills/${skill.id}`}>{skill.name}</Link>
    </li>
  ))}
</ul>

    </section>
  ) 
}
 

