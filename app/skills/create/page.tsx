

import { createSkill } from '@/app/actions/skills'
import React, { useActionState } from 'react'


const initialState={
    message:""
}

export default function NewSkillPage() {

    const [state,formAction,pending]=useActionState(createSkill,initialState)

  return (
    <form action={formAction}>
      <input name='name' className='input input-bordered w-full'/>
      <textarea name="description" rows={3} className='input input-bordered w-ful' />
      <input name="category" className='input input-bordered w-full'/>

    </form>
  )
}
