import React from 'react'

type SkillsPageParams={
    params:{
        identifier:string
    }
}

export default async function SkillsPage({params}:SkillsPageParams) {
  
    const {identifier}=await params
  
    return (
    <div>
      This is the Details page for {identifier}
      
    </div>
  )
}
