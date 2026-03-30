import { NextRequest, NextResponse } from 'next/server';

// TODO: Implémenter la gestion des comptes bancaires

export async function GET(req: NextRequest) {
  // TODO: Retourner la liste des comptes bancaires
  return NextResponse.json({ message: 'Liste des comptes bancaires' });
}

export async function POST(req: NextRequest) {
  // TODO: Créer un compte bancaire
  return NextResponse.json({ message: 'Compte bancaire créé' });
}
