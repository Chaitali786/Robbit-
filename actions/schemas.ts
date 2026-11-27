import {z} from 'zod'

export const loginSchema = z.object(
  {email: z.email("Zod says incorrect email !") ,
   password: z.string().min(6,"Zod says no ! Password must be 6 characters long")
}
)  

export const signUpSchema = z.object(
  {
   username: z.string().min(8,"You need atleast 8 characters"),
   email: z.email("Zod says incorrect email !") ,
   password: z.string().min(6,"Zod says no ! Password must be 6 characters long")
}
)  

export const postSchema = z.object(
  {
   title: z.string().min(8,"You need atleast 8 characters"),
   category: z.string().min(8,"Please select category"),
   content: z.string("Zod says content are optional!").optional() ,
   //image:z.instanceof(FormData).optional()
   image: z.any().optional()
}
) 

export const editPostSchema = postSchema.omit({ category: true });

export const commentSchema = z.object({
  content : z.string().min(3,"Comments must be 3 character long !")
})