import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion des dépenses
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des dépenses
  return NextResponse.json({ message: 'Liste des dépenses' });
}
export async function POST(req: NextRequest) {
  // TODO: Créer une dépense
  return NextResponse.json({ message: 'Dépense créée' });
}
