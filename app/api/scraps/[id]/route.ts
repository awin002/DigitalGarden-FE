import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type UpdateScrapInput = {
  title?: unknown;
  body?: unknown;
};

type RouteContext = {
  params: Promise<{ id: string }> | { id: string };
};

async function resolveId(context: RouteContext) {
  const params = await context.params;
  return params.id;
}

export async function GET(_: Request, context: RouteContext) {
  const id = await resolveId(context);

  const scrap = await prisma.scrap.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      body: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!scrap) {
    return NextResponse.json({ error: "scrap not found." }, { status: 404 });
  }

  return NextResponse.json({ data: scrap });
}

export async function PATCH(request: Request, context: RouteContext) {
  const id = await resolveId(context);

  let payload: UpdateScrapInput;
  try {
    payload = (await request.json()) as UpdateScrapInput;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const data: { title?: string; body?: string } = {};

  if (payload.title !== undefined) {
    if (typeof payload.title !== "string" || !payload.title.trim()) {
      return NextResponse.json({ error: "title must be a non-empty string." }, { status: 400 });
    }
    data.title = payload.title.trim();
  }

  if (payload.body !== undefined) {
    if (typeof payload.body !== "string") {
      return NextResponse.json({ error: "body must be a string." }, { status: 400 });
    }
    data.body = payload.body;
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: "No updatable fields provided." }, { status: 400 });
  }

  try {
    const updated = await prisma.scrap.update({
      where: { id },
      data,
      select: {
        id: true,
        title: true,
        body: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({ data: updated });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ error: "scrap not found." }, { status: 404 });
    }
    throw error;
  }
}

export async function DELETE(_: Request, context: RouteContext) {
  const id = await resolveId(context);

  try {
    await prisma.scrap.delete({
      where: { id },
    });
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return NextResponse.json({ error: "scrap not found." }, { status: 404 });
    }
    throw error;
  }
}
