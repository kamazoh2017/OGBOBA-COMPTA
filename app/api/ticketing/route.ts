import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion de la billetterie
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des tickets
  return NextResponse.json({ message: 'Liste des tickets' });
}
export async function POST(req: NextRequest) {
  // TODO: Créer un ticket
  return NextResponse.json({ message: 'Ticket créé' });
}
