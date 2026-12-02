// [PHASE 2 - BILLING] import api from "../../utils/axios"
//
// [PHASE 2 - BILLING] export const verifyPayment=async (payload) => {
// [PHASE 2 - BILLING]     try {
// [PHASE 2 - BILLING]         const {data}=await api.post("/api/billing/verify",payload)
// [PHASE 2 - BILLING]         console.log(data)
// [PHASE 2 - BILLING]         return data
// [PHASE 2 - BILLING]     } catch (error) {
// [PHASE 2 - BILLING]         console.log(error)
// [PHASE 2 - BILLING]         return []
// [PHASE 2 - BILLING]     }
// [PHASE 2 - BILLING] }