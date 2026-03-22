import {
	defineDocumentType,
	defineNestedType,
	makeSource,
} from "contentlayer/source-files"
import { title } from "process"

const Author = defineNestedType(() => ({
	name: "Author",
	fields: {
		name: {
			type: "string",
		},
		avatar: {
			type: "string",
		},
	},
}))

export const Post = defineDocumentType(() => ({
	name: "Post",
	filePathPattern: `**/*.md`,
	fields: {
		title: { type: "string", required: true },
		date: { type: "date", required: true },
		description: { type: "string", required: true },
		image: { type: "string", required: true },
		author: {
			type: "nested",
			of: Author,
		},
	},
	computedFields: {
		slug: {
			type: "string",
			resolve: (doc) => doc._raw.sourceFileName.replace(".md", ""),
		},
	},
}))

export default makeSource({ contentDirPath: "posts", documentTypes: [Post] })
