import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion de l'audit
export async function GET(req: NextRequest) {
  // TODO: Retourner le journal d'audit
  return NextResponse.json({ message: 'Journal d\'audit' });
}
