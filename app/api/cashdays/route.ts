import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter la gestion des journées de caisse
export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des journées de caisse
  return NextResponse.json({ message: 'Liste des journées de caisse' });
}
export async function POST(req: NextRequest) {
  // TODO: Créer une journée de caisse
  return NextResponse.json({ message: 'Journée de caisse créée' });
}
