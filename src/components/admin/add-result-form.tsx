
"use client";

import { useForm, useFieldArray, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { addDoc, collection } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { LotteryResult } from '@/lib/types';
import { Trash2 } from 'lucide-react';


const formSchema = z.object({
  lotteryType: z.enum(['Powerball', 'Mega Millions']),
  date: z.string().refine((val) => !isNaN(Date.parse(val)), { message: "Fecha inválida" }),
  jackpotAnnuity: z.coerce.number().positive(),
  jackpotCash: z.coerce.number().positive(),
  winningNumbers: z.object({
      numbers: z.array(z.coerce.number().int().min(1).max(70)).length(5, "Se requieren 5 números"),
      specialBall: z.coerce.number().int().min(1).max(26),
  }),
  multiplierName: z.enum(['Power Play', 'Megaplier']).optional(),
  multiplierValue: z.coerce.number().optional(),
  payouts: z.array(z.object({
      match: z.string().min(1, "El acierto no puede estar vacío"),
      prize: z.string().min(1, "El premio no puede estar vacío"),
  })).optional(),
});

export function AddResultForm() {
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            lotteryType: 'Powerball',
            date: '',
            jackpotAnnuity: 0,
            jackpotCash: 0,
            winningNumbers: {
                numbers: ['', '', '', '', ''],
                specialBall: '',
            },
            payouts: [],
        },
    });

    const lotteryType = useWatch({
      control: form.control,
      name: 'lotteryType',
    });

    const { fields, append, remove } = useFieldArray({
        control: form.control,
        name: "payouts",
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            const docData = {
                ...values,
                id: '', // Firestore will generate an ID
                multiplierName: values.lotteryType === 'Powerball' ? 'Power Play' : 'Megaplier',
            }
            const collectionName = values.lotteryType === 'Powerball' ? 'powerballResults' : 'megaMillionsResults';
            await addDoc(collection(db, collectionName), docData);

            toast({
                title: '¡Resultado Guardado!',
                description: 'El nuevo resultado de lotería ha sido agregado.',
            });
            form.reset();
        } catch (error) {
            console.error("Error adding document: ", error);
            toast({
                variant: 'destructive',
                title: 'Error',
                description: 'No se pudo guardar el resultado.',
            });
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="lotteryType"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Tipo de Lotería</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Selecciona un tipo" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="Powerball">Powerball</SelectItem>
                                    <SelectItem value="Mega Millions">Mega Millions</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField control={form.control} name="date" render={({ field }) => (<FormItem><FormLabel>Fecha del Sorteo</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="jackpotAnnuity" render={({ field }) => (<FormItem><FormLabel>Jackpot (Anualidad)</FormLabel><FormControl><Input type="number" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                <FormField control={form.control} name="jackpotCash" render={({ field }) => (<FormItem><FormLabel>Jackpot (Efectivo)</FormLabel><FormControl><Input type="number" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />

                <div className="space-y-2">
                    <FormLabel>Números Ganadores</FormLabel>
                    <div className="flex gap-2">
                        {Array.from({ length: 5 }).map((_, index) => (
                             <FormField key={index} control={form.control} name={`winningNumbers.numbers.${index}`} render={({ field }) => (<FormItem><FormControl><Input type="number" placeholder="#" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                        ))}
                        <FormField control={form.control} name="winningNumbers.specialBall" render={({ field }) => (<FormItem><FormControl><Input type="number" placeholder="PB" {...field} value={field.value || ''} /></FormControl><FormMessage /></FormItem>)} />
                    </div>
                </div>

                {lotteryType === 'Powerball' && (
                    <FormField
                        control={form.control}
                        name="multiplierValue"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Power Play</FormLabel>
                                <Select onValueChange={(value) => field.onChange(Number(value))} defaultValue={field.value?.toString()}>
                                     <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona un multiplicador" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="2">2x</SelectItem>
                                        <SelectItem value="3">3x</SelectItem>
                                        <SelectItem value="4">4x</SelectItem>
                                        <SelectItem value="5">5x</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                )}
                 {lotteryType === 'Mega Millions' && (
                    <FormField
                        control={form.control}
                        name="multiplierValue"
                        render={({ field }) => (
                           <FormItem>
                                <FormLabel>Megaplier</FormLabel>
                                <Select onValueChange={(value) => field.onChange(Number(value))} defaultValue={field.value?.toString()}>
                                     <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Selecciona un multiplicador" />
                                        </Trigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="2">2x</SelectItem>
                                        <SelectItem value="3">3x</SelectItem>
                                        <SelectItem value="4">4x</SelectItem>
                                        <SelectItem value="5">5x</SelectItem>
                                        <SelectItem value="10">10x</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                )}

                 <div>
                    <FormLabel>Tabla de Premios</FormLabel>
                    <div className="space-y-4">
                        {fields.map((field, index) => (
                            <div key={field.id} className="flex gap-2 items-center">
                                <FormField
                                    control={form.control}
                                    name={`payouts.${index}.match`}
                                    render={({ field }) => (
                                        <FormItem className="flex-1">
                                            <FormControl><Input {...field} placeholder="Acierto (ej. 5 + PB)" /></FormControl>
                                             <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name={`payouts.${index}.prize`}
                                    render={({ field }) => (
                                       <FormItem className="flex-1">
                                            <FormControl><Input {...field} placeholder="Premio (ej. Jackpot)" /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="button" variant="destructive" size="icon" onClick={() => remove(index)}>
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                         <Button
                            type="button"
                            variant="outline"
                            onClick={() => append({ match: '', prize: '' })}
                        >
                            Añadir Fila de Premio
                        </Button>
                    </div>
                </div>
                
                <Button type="submit">Guardar Resultado</Button>
            </form>
        </Form>
    );
}
