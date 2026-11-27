'use server'

import z from "zod"
import { postSchema } from "./schemas"
import { createClient } from "@/lib/supabase/serverClients"
import slugify from "@/lib/supabase/slugify"
import { redirect } from "next/navigation"
import uploadImages from "@/lib/supabase/upload-images"

export const CreatePost = async (postdata: z.infer<typeof postSchema >) => {
  const parsedData = postSchema.parse(postdata)
  const slug = slugify(parsedData.title)
  const supabase = await createClient()
  const {data:{user}} = await supabase.auth.getUser()

  if(!user) throw new Error ("Unauthorized Access !!!")
    
    
   const imageFile = postdata.image?.get('image')

   /*if(!(imageFile instanceof File) && imageFile !== null ){
    throw Error ("Image is not in a valid format")
   }*/
  const hasValidImage = imageFile instanceof File && imageFile.size > 0
  const imageUrl = hasValidImage ? await uploadImages(imageFile) : null

  if (imageFile !== undefined && imageFile !== null && !(imageFile instanceof File)) {
    throw new Error("Image is not in a valid format")
  }
   

    const {data, error} = await supabase.from("Post").insert([{
      ...parsedData,
      
      slug:slug,
      author:user.id,
      image:imageUrl
    }])
    if(error) {
      console.log(error)
      throw new Error(error.message)
    }
    redirect(`/${slug}`)
}