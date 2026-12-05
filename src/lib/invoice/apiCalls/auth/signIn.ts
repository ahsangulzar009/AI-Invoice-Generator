import { SignInSchema } from "@/validators/auth.validator";
import { signInAction, SignInResponse } from "../../actions/auth/signIn";
export { type SignInResponse } from "../../actions/auth/signIn";


export const signIn = async (
  data: SignInSchema
) => {
  try {
    const res = (await signInAction(data)) as SignInResponse;
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while logging out" }
  }
}