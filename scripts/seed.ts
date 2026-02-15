import { config } from "dotenv";

config({ path: ".env.local" });
config();

import { prisma } from "../lib/prisma";

async function main() {
	console.log("Seeding database...");

	const scrap1 = await prisma.scrap.create({
		data: {
			title: "Prismaの基本的な使い方",
			body: "Prismaはデータベースをコードの中で簡潔に操作できるORMです。スキーマを定義して、型安全なクエリを実行できます。",
		},
	});

	const scrap2 = await prisma.scrap.create({
		data: {
			title: "Next.jsでのAPI開発",
			body: "Next.jsの app/api ディレクトリを使用することで、簡単にバックエンドのAPIを構築できます。ファイルベースのルーティングで直感的に開発できます。",
		},
	});

	console.log("✅ Scraps created successfully!");
	console.log("Scrap 1:", scrap1);
	console.log("Scrap 2:", scrap2);
}

main()
	.catch((e) => {
		console.error("❌ Error seeding database:", e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
