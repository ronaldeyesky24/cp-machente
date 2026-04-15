import asyncio
import os
import time
from playwright.async_api import async_playwright
from moviepy import VideoFileClip, AudioFileClip, afx

async def capture():
    output_dir = "temp_capture"
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
    else:
        # Limpiar capturas previas para evitar confusiones
        for f in os.listdir(output_dir):
            if f.endswith(".webm"):
                os.remove(os.path.join(output_dir, f))

    print("Iniciando captura de video cinematográfica (1080p)...")
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        context = await browser.new_context(
            viewport={'width': 1920, 'height': 1080},
            record_video_dir=output_dir,
            record_video_size={'width': 1920, 'height': 1080}
        )
        page = await context.new_page()
        
        file_path = "file:///" + os.path.abspath("index.html").replace("\\", "/")
        await page.goto(file_path)
        
        print("Página cargada. Iniciando presentación...")
        await page.wait_for_selector("#btn-play")
        await page.click("#btn-play")
        
        print("Grabando video y overlays... Duración aproximada: 5-6 minutos.")
        try:
            # Esperamos el final de la presentación
            await page.wait_for_selector(".overlay.active h1:has-text('FIN')", timeout=600000)
            print("Video finalizado detectado por el sistema.")
        except Exception as e:
            print(f"Estado: Timeout o fin de detección (procediendo con lo capturado).")
            
        await asyncio.sleep(5) # Margen de seguridad para el final
        
        video_path = await page.video.path()
        print(f"Captura completada: {video_path}")
        
        await context.close()
        await browser.close()
        
        return video_path

def finalize_video(raw_video_path):
    output_name = "machente_promocional_2026.mp4"
    audio_path = os.path.abspath("audio1.mp3")
    
    print("\nIniciando fase de codificación y mezcla de audio...")
    try:
        # Si el video final ya existe, intentar borrarlo para evitar conflictos
        if os.path.exists(output_name):
            try: os.remove(output_name)
            except: pass

        video_clip = VideoFileClip(raw_video_path)
        
        if os.path.exists(audio_path):
            print(f"Mezclando música de fondo (looping habilitado): {os.path.basename(audio_path)}")
            audio_clip = AudioFileClip(audio_path)
            # Asegurar que el audio se repita durante todo el video
            audio_loop = audio_clip.with_effects([afx.AudioLoop(duration=video_clip.duration)])
            final_video = video_clip.with_audio(audio_loop)
        else:
            print("Aviso: No se encontró audio1.mp3. Generando video sin música.")
            final_video = video_clip

        print(f"Renderizando MP4 final h.264 (esto puede tardar unos minutos)...")
        final_video.write_videofile(
            output_name, 
            codec="libx264", 
            audio_codec="aac", 
            fps=30,
            preset="medium", # Balance calidad/velocidad
            threads=4
        )
        print(f"\n¡ÉXITO! Video final listo en: {output_name}")
        
        video_clip.close()
        if 'audio_loop' in locals():
            audio_loop.close()
            
    except Exception as e:
        print(f"\nERROR durante la finalización: {e}")

async def main():
    start_time = time.time()
    raw_path = await capture()
    if raw_path:
        finalize_video(raw_path)
    
    end_time = time.time()
    duration_mins = (end_time - start_time) / 60
    print(f"\nProceso total completado en {duration_mins:.1f} minutos.")

if __name__ == "__main__":
    asyncio.run(main())
