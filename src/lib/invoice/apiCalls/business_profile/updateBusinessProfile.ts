
import { UpdateBusinessProfileSchema } from "@/validators/businessProfile.validator";
import { updateBusinessProfileAction, UpdateBusinessProfileResponse } from "../../actions/buesiness_profile/updateBusinessProfile";
export { type UpdateBusinessProfileResponse } from "../../actions/buesiness_profile/updateBusinessProfile";

export const updateBusinessProfile = async (
  body: UpdateBusinessProfileSchema
) =>{
  try {
    const res = (await updateBusinessProfileAction(body)) as UpdateBusinessProfileResponse
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while creating profile" }
  }
}