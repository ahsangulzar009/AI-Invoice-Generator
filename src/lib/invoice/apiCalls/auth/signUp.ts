import { SignUpSchema } from "@/validators/auth.validator";
import { signUpAction, SignUpResponse } from "../../actions/auth/signUp";
export { type SignUpResponse } from "../../actions/auth/signUp";


export const signUp = async (
  data: SignUpSchema
) => {
  try {
    const res = (await signUpAction(data)) as SignUpResponse;
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while signing up" }
  }
}