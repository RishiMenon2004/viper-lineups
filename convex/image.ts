import { v } from "convex/values"
import { mutation } from "./_generated/server"

declare const process: { env: Record<string, string | undefined> }

function assertAdmin(adminKey: string) {
	const expected = process.env.ADMIN_KEY
	if (!expected || adminKey !== expected) {
		throw new Error("Unauthorized")
	}
}

export const generateUploadUrl = mutation({
	args: {
		adminKey: v.string(),
	},
	handler: async ({ storage }, { adminKey }) => {
		assertAdmin(adminKey)
		return await storage.generateUploadUrl()
	}
})

export const deleteImage =  mutation({
	args: {
		storageId: v.id("_storage"),
		adminKey: v.string(),
	},
	handler: async ({ storage }, { storageId, adminKey }) => {
		assertAdmin(adminKey)
		return await storage.delete( storageId )
	}
})