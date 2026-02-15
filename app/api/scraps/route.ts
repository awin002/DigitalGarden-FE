import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type CreateScrapInput = {
  title?: unknown;
  body?: unknown;
};

const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

function parsePagination(searchParams: URLSearchParams) {
  const pageParam = Number(searchParams.get("page") ?? "1");
  const limitParam = Number(searchParams.get("limit") ?? String(DEFAULT_LIMIT));

  const page = Number.isFinite(pageParam) && pageParam > 0 ? Math.floor(pageParam) : 1;
  const limit =
    Number.isFinite(limitParam) && limitParam > 0
      ? Math.min(Math.floor(limitParam), MAX_LIMIT)
      : DEFAULT_LIMIT;

  return { page, limit };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const { page, limit } = parsePagination(searchParams);

  const [total, scraps] = await Promise.all([
    prisma.scrap.count(),
    prisma.scrap.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true,
        title: true,
        body: true,
        createdAt: true,
        updatedAt: true,
      },
    }),
  ]);

  return NextResponse.json({
    data: scraps,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  });
}

export async function POST(request: Request) {
  let payload: CreateScrapInput;

  try {
    payload = (await request.json()) as CreateScrapInput;
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body." },
      {
        status: 400,
      }
    );
  }

  const title = typeof payload.title === "string" ? payload.title.trim() : "";
  const body = typeof payload.body === "string" ? payload.body : "";

  if (!title) {
    return NextResponse.json(
      { error: "title is required." },
      {
        status: 400,
      }
    );
  }

  const scrap = await prisma.scrap.create({
    data: {
      title,
      body,
    },
    select: {
      id: true,
      title: true,
      body: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return NextResponse.json({ data: scrap }, { status: 201 });
}
