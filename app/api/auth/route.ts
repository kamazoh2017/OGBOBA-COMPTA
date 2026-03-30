import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter l'authentification
export async function POST(req: NextRequest) {
  // TODO: Authentifier un utilisateur
  return NextResponse.json({ message: 'Authentification' });
}
