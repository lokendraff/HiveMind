// [PHASE 2 - BILLING] import { checkAgentLimit } from "../config/agentLimit.js"
import { searchTool } from "../config/tavily.js"
// [PHASE 2 - BILLING] import { deductCredits } from "../utils/deductCredits.js"

export const searchAgent = async (state) => {
    try {
        // [PHASE 2 - BILLING] await checkAgentLimit(state.userId, "search")
        const results = await searchTool.invoke({
            query: state.prompt
        })
        // [PHASE 2 - BILLING] await deductCredits(state.userId, "search")
        console.log(results)
        return {
            ...state,
            searchResults: results,
            images: results.images
        }
    } catch (error) {
        console.log(error)
        return {
            ...state,
            searchResults: [],
            images: [],
            aiResponse: error?.data?.message || "failed to search"
        }
    }
}