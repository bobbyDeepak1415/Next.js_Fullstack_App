import React from 'react'

export async function createSkill(prevState:any,formData:FormData) {
 
    const name=formData.get("name") as string;

    const description= formData.get("description") as string
    const category= formData.get("category") as string


    if(!name || !description || !category){
        return {message:"Please fill in all the fields"}
    }
   
    const newSkill={
        id:Date.now().toString(),
        name,
        description,
        category,
        createdAt:new Date().toString(),
        updatedAt:new Date().toString(),

    }


}
