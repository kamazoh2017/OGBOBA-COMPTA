import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion du reporting
export async function GET(req: NextRequest) {
  // TODO: Retourner les rapports
  return NextResponse.json({ message: 'Liste des rapports' });
}
