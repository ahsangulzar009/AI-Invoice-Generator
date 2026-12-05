import { CreateBusinessProfileSchema } from "@/validators/businessProfile.validator";
import { createBusinessProfileAction, CreateBusinessProfileResponse } from "../../actions/buesiness_profile/createBusinessProfile";
export { type CreateBusinessProfileResponse } from "../../actions/buesiness_profile/createBusinessProfile";


export const createBusinessProfile = async (
  body: CreateBusinessProfileSchema
) =>{
  try {
    const res = (await createBusinessProfileAction(body)) as CreateBusinessProfileResponse
    return { data: res };
  } catch (error) {
    return { success: false, message: "Error occurred while creating profile" }
  }
}