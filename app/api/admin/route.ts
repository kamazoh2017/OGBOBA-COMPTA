import { NextRequest, NextResponse } from 'next/server';
// TODO: Implémenter l'administration des référentiels
export async function GET(req: NextRequest) {
  // TODO: Retourner les référentiels
  return NextResponse.json({ message: 'Liste des référentiels' });
}
