-- Fix RLS and Replica Identity for partidas_ajedrez Realtime

-- 1. Permitir que tanto el retador (blancas) como el que acepta (negras) inserten la partida
DROP POLICY IF EXISTS "Residentes crean partidas en su asilo" ON public.partidas_ajedrez;
CREATE POLICY "Residentes crean partidas en su asilo"
    ON public.partidas_ajedrez FOR INSERT
    WITH CHECK (
        public.pertenece_al_asilo(asilo_id) AND
        EXISTS (
            SELECT 1 FROM public.asilo_miembros
            WHERE (id = jugador_blancas OR id = jugador_negras) AND usuario_id = auth.uid()
        )
    );

-- 2. Asegurar que la política de UPDATE también cubra a ambos jugadores
DROP POLICY IF EXISTS "Jugadores actualizan sus partidas" ON public.partidas_ajedrez;
CREATE POLICY "Jugadores actualizan sus partidas"
    ON public.partidas_ajedrez FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM public.asilo_miembros
            WHERE (id = jugador_blancas OR id = jugador_negras) AND usuario_id = auth.uid()
        )
    )
    WITH CHECK (
        EXISTS (
            SELECT 1 FROM public.asilo_miembros
            WHERE (id = jugador_blancas OR id = jugador_negras) AND usuario_id = auth.uid()
        )
    );

-- 3. Habilitar REPLICA IDENTITY FULL para que Supabase Realtime propague todos los campos en UPDATE
ALTER TABLE public.partidas_ajedrez REPLICA IDENTITY FULL;
