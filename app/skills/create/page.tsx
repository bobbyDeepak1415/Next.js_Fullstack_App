'use client'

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
<p aria-live='polite' className='text-red-500'>{state?.message}</p>

<button disabled={pending}>{pending ?"Creating..." : "Create Skill"}</button>

    </form>
  )
}
