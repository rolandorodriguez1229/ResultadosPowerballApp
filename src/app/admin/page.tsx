
'use client';

import { AddResultForm } from '@/components/admin/add-result-form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminPage() {
  return (
    <div className="container mx-auto max-w-2xl py-12 px-4">
        <h1 className="text-3xl font-bold text-primary mb-8 text-center">Panel de Administración</h1>
      <Card>
        <CardHeader>
          <CardTitle>Agregar Nuevo Resultado de Lotería</CardTitle>
        </CardHeader>
        <CardContent>
          <AddResultForm />
        </CardContent>
      </Card>
    </div>
  );
}
