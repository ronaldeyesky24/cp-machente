import os
from moviepy import VideoFileClip, AudioFileClip, afx

def finalize_video(raw_video_path):
    output_name = "machente_promocional_2026.mp4"
    audio_path = os.path.abspath("audio1.mp3")
    
    print(f"Finalizando video desde {raw_video_path}...")
    try:
        video_clip = VideoFileClip(raw_video_path)
        
        if os.path.exists(audio_path):
            print(f"Mezclando con audio (looping): {audio_path}")
            audio_clip = AudioFileClip(audio_path)
            # Aplicamos el loop para que cubra toda la duración del video
            audio_loop = audio_clip.with_effects([afx.AudioLoop(duration=video_clip.duration)])
            final_video = video_clip.with_audio(audio_loop)
        else:
            print("Audio no encontrado, exportando solo video.")
            final_video = video_clip

        final_video.write_videofile(output_name, codec="libx264", audio_codec="aac", fps=30)
        print(f"¡Éxito! Video final generado: {output_name}")
        
        video_clip.close()
        if 'audio_clip' in locals():
            audio_clip.close()
            
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    capture_dir = "temp_capture"
    files = [f for f in os.listdir(capture_dir) if f.endswith(".webm")]
    if files:
        finalize_video(os.path.join(capture_dir, files[0]))
    else:
        print("No se encontró el archivo webm.")
