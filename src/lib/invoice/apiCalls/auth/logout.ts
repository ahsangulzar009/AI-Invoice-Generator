import { logoutAction, LogoutResponse } from "../../actions/auth/logout";
export { type LogoutResponse } from "../../actions/auth/logout";


export const logout = async () => {
  try {
    const res = await logoutAction() as LogoutResponse
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while signi" }
  }
}