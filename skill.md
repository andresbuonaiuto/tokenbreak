# TokenBreak — AI Skill

Paste this file into Claude, ChatGPT, or any AI assistant to generate a fully functional standalone TokenBreak app in your local environment.

---

## Prompt to use

Paste everything below the horizontal rule into your AI:

---

Build me a standalone web app called **TokenBreak** using Vite + React + TypeScript.

TokenBreak turns Claude (or any AI) token wait times into active recovery sessions. The user picks how much time they have (5, 15, or 30 minutes), and gets a randomized exercise routine with no equipment needed.

### Customization — ask me before generating:
1. **Accent color** — default is `#5c7ff8` (blue). What color do you want?
2. **Font** — default is Inter. Do you want a different Google Font?
3. **Language default** — `en` (English) or `es` (Spanish)?
4. **Footer attribution** — include a footer link? If yes, to what URL?

---

### File structure to generate:

```
tokenbreak/
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx
    ├── index.css
    ├── App.tsx
    ├── data/
    │   └── exercises.ts
    ├── lib/
    │   └── tokenbreak.ts
    └── components/
        └── TokenBreak.tsx
```

---

### `src/data/exercises.ts` — exercise pool (copy verbatim)

```typescript
export type Category = 'mobility' | 'strength' | 'breathing' | 'eyes'
export type Lang = 'es' | 'en'

export interface Exercise {
  id: string
  name: Record<Lang, string>
  description: Record<Lang, string>
  duration: number
  category: Category
  cues: Record<Lang, string[]>
}

export const exercises: Exercise[] = [
  { id: 'neck-rolls', name: { es: 'Rotaciones de cuello', en: 'Neck rolls' }, description: { es: 'Suelta la tensión acumulada en el cuello después de horas mirando la pantalla.', en: 'Release tension built up in your neck after hours looking at a screen.' }, duration: 60, category: 'mobility', cues: { es: ['Baja la barbilla al pecho lentamente', 'Rota el cuello hacia la derecha hasta el hombro', 'Lleva la cabeza hacia atrás con suavidad', 'Rota hacia la izquierda y vuelve al centro', 'Repite 5 veces en cada dirección'], en: ['Slowly drop your chin to your chest', 'Rotate your neck to the right toward your shoulder', 'Gently tilt your head back', 'Rotate to the left and return to center', 'Repeat 5 times in each direction'] } },
  { id: 'shoulder-circles', name: { es: 'Círculos de hombros', en: 'Shoulder circles' }, description: { es: 'Activa la movilidad de los hombros y libera tensión del trapecio.', en: 'Activate shoulder mobility and release trapezius tension.' }, duration: 60, category: 'mobility', cues: { es: ['Sube los hombros hacia las orejas', 'Llévalos hacia atrás abriendo el pecho', 'Bájalos y lleva hacia adelante', 'Completa el círculo volviendo arriba', 'Haz 8 círculos hacia atrás y 8 hacia adelante'], en: ['Raise your shoulders up toward your ears', 'Roll them back, opening your chest', 'Lower them down and bring forward', 'Complete the circle by going back up', 'Do 8 circles backward and 8 forward'] } },
  { id: 'hip-flexor-stretch', name: { es: 'Estiramiento de cadera', en: 'Hip flexor stretch' }, description: { es: 'Contrarresta el acortamiento de cadera por estar sentado.', en: 'Counter the hip tightness from sitting for long periods.' }, duration: 90, category: 'mobility', cues: { es: ['Ponte de pie y da un paso largo hacia adelante', 'Baja la rodilla trasera al suelo con control', 'Empuja la cadera hacia adelante y abajo', 'Mantén la espalda recta y el pecho arriba', 'Aguanta 30 segundos y cambia de pierna'], en: ['Stand up and take a large step forward', 'Lower your back knee to the ground with control', 'Push your hip forward and down', 'Keep your back straight and chest up', 'Hold for 30 seconds and switch legs'] } },
  { id: 'thoracic-rotation', name: { es: 'Rotación torácica', en: 'Thoracic rotation' }, description: { es: 'Moviliza la columna dorsal, la zona más rígida en trabajadores de escritorio.', en: 'Mobilize the thoracic spine — the stiffest area for desk workers.' }, duration: 60, category: 'mobility', cues: { es: ['Siéntate en el borde de la silla con pies en el suelo', 'Cruza los brazos sobre el pecho', 'Rota el tronco hacia la derecha tan lejos como puedas', 'Aguanta 2 segundos y vuelve al centro', 'Alterna 10 veces por lado'], en: ['Sit on the edge of your chair with feet flat on the floor', 'Cross your arms over your chest', 'Rotate your torso to the right as far as you can', 'Hold for 2 seconds and return to center', 'Alternate 10 times per side'] } },
  { id: 'wrist-circles', name: { es: 'Movilidad de muñecas', en: 'Wrist mobility' }, description: { es: 'Esencial para quienes escriben muchas horas seguidas.', en: 'Essential for anyone who types for hours on end.' }, duration: 45, category: 'mobility', cues: { es: ['Extiende los brazos al frente con puños cerrados', 'Rota las muñecas en círculos grandes', '10 rotaciones hacia dentro y 10 hacia fuera', 'Luego abre y cierra los dedos con fuerza 10 veces'], en: ['Extend your arms in front with fists closed', 'Rotate your wrists in large circles', '10 rotations inward and 10 outward', 'Then open and close your fingers firmly 10 times'] } },
  { id: 'cat-cow', name: { es: 'Gato-vaca', en: 'Cat-cow' }, description: { es: 'Moviliza toda la columna y mejora la circulación en la zona lumbar.', en: 'Mobilize the entire spine and improve circulation in the lower back.' }, duration: 60, category: 'mobility', cues: { es: ['Apoya manos y rodillas en el suelo (o hazlo sentado)', 'Inhala y arquea la espalda hundiendo el ombligo (vaca)', 'Exhala y redondea la espalda hacia el techo (gato)', 'Muévete lento siguiendo el ritmo de tu respiración', 'Repite 10 veces completas'], en: ['Get on hands and knees (or do it seated)', 'Inhale and arch your back, dropping your belly (cow)', 'Exhale and round your back toward the ceiling (cat)', 'Move slowly following your breath rhythm', 'Repeat 10 full cycles'] } },
  { id: 'standing-forward-fold', name: { es: 'Flexión hacia adelante', en: 'Standing forward fold' }, description: { es: 'Estira isquiotibiales y descomprime la columna dejando caer el peso.', en: 'Stretches hamstrings and decompresses the spine by letting your weight hang.' }, duration: 60, category: 'mobility', cues: { es: ['De pie, pies a la anchura de las caderas', 'Dobla las rodillas ligeramente', 'Deja caer el tronco hacia adelante sin forzar', 'Deja que los brazos cuelguen o sujeta los codos', 'Permanece 45 segundos respirando profundo'], en: ['Stand with feet hip-width apart', 'Bend your knees slightly', 'Let your torso hang forward without forcing', 'Let your arms dangle or hold opposite elbows', 'Stay for 45 seconds breathing deeply'] } },
  { id: 'thread-the-needle', name: { es: 'Enhebrar la aguja', en: 'Thread the needle' }, description: { es: 'Uno de los mejores ejercicios para desbloquear la columna torácica rígida por el escritorio.', en: 'One of the best moves to unlock the thoracic spine stiffened by desk work.' }, duration: 60, category: 'mobility', cues: { es: ['Apoya manos y rodillas en el suelo', 'Desliza el brazo derecho por el suelo hacia la izquierda, girando el torso', 'Lleva el hombro derecho hacia el suelo tanto como puedas', 'Aguanta 3 segundos sintiendo el estiramiento en la espalda', 'Vuelve al centro y repite 5 veces por lado'], en: ['Get on hands and knees on the floor', 'Slide your right arm along the floor to the left, rotating your torso', 'Lower your right shoulder toward the floor as far as you can', 'Hold for 3 seconds feeling the stretch in your back', 'Return to center and repeat 5 times per side'] } },
  { id: 'chest-opener', name: { es: 'Apertura de pecho en silla', en: 'Chair chest opener' }, description: { es: 'Contrarresta directamente la postura encorvada de horas frente al ordenador.', en: 'Directly counters the hunched posture from hours in front of a computer.' }, duration: 45, category: 'mobility', cues: { es: ['Siéntate en el borde de la silla', 'Entrelaza los dedos detrás de la cabeza con los codos abiertos', 'Arquea suavemente la espalda sobre el respaldo de la silla', 'Mira hacia el techo y abre el pecho al máximo', 'Aguanta 5 segundos, vuelve y repite 8 veces'], en: ['Sit on the edge of your chair', 'Interlace your fingers behind your head with elbows wide open', 'Gently arch your back over the top of the chair back', 'Look up toward the ceiling and open your chest fully', 'Hold for 5 seconds, return, and repeat 8 times'] } },
  { id: 'leg-swings', name: { es: 'Balanceos de pierna', en: 'Leg swings' }, description: { es: 'Movilización dinámica de cadera que activa los flexores sin necesitar suelo.', en: 'Dynamic hip mobilization that activates the flexors without needing the floor.' }, duration: 60, category: 'mobility', cues: { es: ['De pie junto a la pared, apoya una mano para equilibrio', 'Balancea la pierna derecha hacia adelante y hacia atrás de forma fluida', 'Aumenta el rango progresivamente sin forzar', 'Haz 15 balanceos adelante-atrás y 15 laterales', 'Cambia de pierna y repite'], en: ['Stand next to a wall, rest one hand for balance', 'Swing your right leg forward and backward in a smooth arc', 'Gradually increase the range without forcing', 'Do 15 forward-back swings and 15 side-to-side', 'Switch legs and repeat'] } },
  { id: 'ankle-circles', name: { es: 'Círculos de tobillo', en: 'Ankle circles' }, description: { es: 'Reactiva la circulación en los pies y tobillos, ignorados durante horas de trabajo sedentario.', en: 'Reactivates circulation in the feet and ankles, ignored during hours of sedentary work.' }, duration: 45, category: 'mobility', cues: { es: ['Siéntate y levanta el pie derecho del suelo', 'Rota el tobillo en círculos grandes y lentos', '10 rotaciones en sentido horario y 10 en antihorario', 'Luego flexiona y extiende el pie 10 veces', 'Cambia de pie y repite'], en: ['Sit and lift your right foot off the floor', 'Rotate your ankle in large, slow circles', '10 rotations clockwise and 10 counterclockwise', 'Then flex and extend your foot 10 times', 'Switch feet and repeat'] } },
  { id: 'wall-pushups', name: { es: 'Flexiones en pared', en: 'Wall push-ups' }, description: { es: 'Activa pecho, hombros y tríceps sin necesitar suelo.', en: 'Activates chest, shoulders and triceps without needing the floor.' }, duration: 60, category: 'strength', cues: { es: ['Colócate a un brazo de distancia de la pared', 'Apoya las palmas a la altura del pecho', 'Baja el pecho hacia la pared controlando el movimiento', 'Empuja de vuelta sin bloquear los codos', 'Haz 3 series de 12 repeticiones'], en: ["Stand one arm's length from the wall", 'Place your palms at chest height', 'Lower your chest toward the wall with control', 'Push back without locking your elbows', 'Do 3 sets of 12 reps'] } },
  { id: 'chair-squats', name: { es: 'Sentadillas con silla', en: 'Chair squats' }, description: { es: 'Activa glúteos, cuádriceps e isquiotibiales. Usa la silla como guía.', en: 'Activates glutes, quads and hamstrings. Use the chair as a guide.' }, duration: 90, category: 'strength', cues: { es: ['De pie delante de tu silla con pies a la anchura de caderas', 'Baja controlando hasta casi tocar la silla', 'Empuja por los talones para volver arriba', 'Mantén el pecho erguido y las rodillas en línea con los pies', 'Haz 3 series de 15 repeticiones'], en: ['Stand in front of your chair with feet hip-width apart', 'Lower with control until you almost touch the chair', 'Push through your heels to stand back up', 'Keep your chest up and knees aligned with your feet', 'Do 3 sets of 15 reps'] } },
  { id: 'calf-raises', name: { es: 'Elevaciones de talones', en: 'Calf raises' }, description: { es: 'Activa las pantorrillas y mejora la circulación en las piernas.', en: 'Activates calves and improves circulation in the legs.' }, duration: 60, category: 'strength', cues: { es: ['De pie, apoya una mano en la pared o silla para equilibrio', 'Sube lentamente sobre las puntas de los pies', 'Aguanta 1 segundo arriba', 'Baja con control sin dejar caer el talón', 'Haz 3 series de 20 repeticiones'], en: ['Stand with one hand on a wall or chair for balance', 'Slowly rise up onto your toes', 'Hold for 1 second at the top', 'Lower with control without dropping your heel', 'Do 3 sets of 20 reps'] } },
  { id: 'desk-plank', name: { es: 'Plancha en escritorio', en: 'Desk plank' }, description: { es: 'Core completo apoyándote en el borde del escritorio.', en: 'Full core workout using the edge of your desk.' }, duration: 60, category: 'strength', cues: { es: ['Apoya los antebrazos en el borde del escritorio', 'Da pasos hacia atrás hasta que el cuerpo forme una línea diagonal', 'Activa el abdomen y los glúteos sin hundir las caderas', 'Mantén la posición 30 segundos y descansa', 'Repite 2 veces'], en: ['Rest your forearms on the edge of your desk', 'Walk your feet back until your body forms a diagonal line', 'Engage your core and glutes without letting your hips drop', 'Hold for 30 seconds then rest', 'Repeat 2 times'] } },
  { id: 'glute-bridges', name: { es: 'Puente de glúteos', en: 'Glute bridges' }, description: { es: 'Activa glúteos e isquiotibiales, contrarresta el glúteo dormido por estar sentado.', en: 'Activates glutes and hamstrings, counters dead butt syndrome.' }, duration: 90, category: 'strength', cues: { es: ['Túmbate boca arriba con rodillas dobladas y pies en el suelo', 'Aprieta los glúteos y empuja las caderas hacia el techo', 'Aguanta 2 segundos arriba con todo apretado', 'Baja con control sin llegar a tocar el suelo', 'Haz 3 series de 15 repeticiones'], en: ['Lie on your back with knees bent and feet flat on the floor', 'Squeeze your glutes and push your hips toward the ceiling', 'Hold for 2 seconds at the top with everything tight', 'Lower with control without touching the floor', 'Do 3 sets of 15 reps'] } },
  { id: 'standing-march', name: { es: 'Marcha en el sitio', en: 'Standing march' }, description: { es: 'Activa la circulación y el sistema cardiovascular sin moverte del espacio.', en: 'Activates circulation and cardiovascular system without leaving your spot.' }, duration: 60, category: 'strength', cues: { es: ['De pie, levanta las rodillas alternando como si marcharas', 'Sube cada rodilla hasta la altura de la cadera', 'Mueve los brazos opuestos al ritmo de las piernas', 'Mantén el ritmo durante 60 segundos'], en: ['Stand and lift your knees alternately as if marching', 'Bring each knee up to hip height', 'Swing the opposite arm to match each leg', 'Keep the rhythm going for 60 seconds'] } },
  { id: 'tricep-dips', name: { es: 'Fondos de tríceps en silla', en: 'Chair tricep dips' }, description: { es: 'Trabaja tríceps y hombros usando solo el borde de la silla.', en: 'Works triceps and shoulders using just the edge of your chair.' }, duration: 60, category: 'strength', cues: { es: ['Siéntate en el borde de la silla con las manos al lado de las caderas', 'Desliza las caderas fuera de la silla', 'Baja doblando los codos hasta 90 grados', 'Empuja de vuelta arriba sin bloquear', 'Haz 3 series de 10 repeticiones'], en: ['Sit on the edge of your chair with hands beside your hips', 'Slide your hips off the chair', 'Lower by bending your elbows to 90 degrees', 'Push back up without locking your elbows', 'Do 3 sets of 10 reps'] } },
  { id: 'reverse-lunges', name: { es: 'Zancadas hacia atrás', en: 'Reverse lunges' }, description: { es: 'Trabaja piernas completas con menor impacto que las zancadas clásicas.', en: 'Works full legs with less impact than forward lunges.' }, duration: 90, category: 'strength', cues: { es: ['De pie con los pies juntos', 'Da un paso largo hacia atrás con la pierna derecha', 'Baja la rodilla trasera sin tocar el suelo', 'Vuelve a la posición inicial y cambia de pierna', 'Haz 10 repeticiones por cada pierna'], en: ['Stand with feet together', 'Take a large step backward with your right leg', 'Lower your back knee without touching the floor', 'Return to start and switch legs', 'Do 10 reps per leg'] } },
  { id: 'wall-sit', name: { es: 'Sentadilla isométrica en pared', en: 'Wall sit' }, description: { es: 'Trabaja cuádriceps e isquiotibiales con tensión sostenida, sin impacto ni suelo.', en: 'Works quads and hamstrings with sustained tension, no impact or floor needed.' }, duration: 60, category: 'strength', cues: { es: ['Apoya la espalda en la pared y desliza hasta que las rodillas formen 90 grados', 'Los muslos deben quedar paralelos al suelo', 'Mantén los pies planos y las rodillas alineadas con los pies', 'Aguanta la posición 30-45 segundos sin mover nada', 'Descansa 20 segundos y repite 2 veces'], en: ['Place your back against the wall and slide down until your knees form 90 degrees', 'Your thighs should be parallel to the floor', 'Keep feet flat and knees aligned with your feet', 'Hold the position for 30-45 seconds without moving', 'Rest 20 seconds and repeat 2 times'] } },
  { id: 'hip-abduction', name: { es: 'Abducción de cadera de pie', en: 'Standing hip abduction' }, description: { es: 'Activa el glúteo medio que se atrofia completamente con el uso de la silla.', en: 'Activates the gluteus medius which completely atrophies from chair use.' }, duration: 60, category: 'strength', cues: { es: ['De pie junto a la pared, apoya una mano para equilibrio', 'Mantén el torso erguido y el core activado', 'Levanta la pierna derecha hacia el lado sin inclinar la cadera', 'Aguanta 1 segundo arriba y baja con control', 'Haz 15 repeticiones por cada pierna'], en: ['Stand next to a wall, rest one hand for balance', 'Keep your torso upright and core engaged', 'Lift your right leg to the side without tilting your hip', 'Hold for 1 second at the top and lower with control', 'Do 15 reps per leg'] } },
  { id: 'shoulder-blade-squeeze', name: { es: 'Compresión de omóplatos', en: 'Shoulder blade squeeze' }, description: { es: 'Fortalece los romboides y contrarresta directamente la postura de hombros hacia adelante.', en: 'Strengthens the rhomboids and directly counters forward shoulder posture.' }, duration: 45, category: 'strength', cues: { es: ['Siéntate o ponte de pie con la espalda recta', 'Lleva los brazos a los lados con los codos doblados a 90 grados', 'Aprieta los omóplatos entre sí como si intentaras sostener un lápiz entre ellos', 'Aguanta 5 segundos con la máxima contracción', 'Suelta y repite 12 veces'], en: ['Sit or stand with your back straight', 'Bring your arms to your sides with elbows bent at 90 degrees', 'Squeeze your shoulder blades together as if trying to hold a pencil between them', 'Hold for 5 seconds at maximum contraction', 'Release and repeat 12 times'] } },
  { id: 'box-breathing', name: { es: 'Respiración en caja', en: 'Box breathing' }, description: { es: 'Técnica usada por Navy SEALs para reducir el estrés y mejorar el enfoque.', en: 'Technique used by Navy SEALs to reduce stress and sharpen focus.' }, duration: 120, category: 'breathing', cues: { es: ['Siéntate derecho y cierra los ojos', 'Inhala por la nariz contando 4 segundos', 'Retén el aire contando 4 segundos', 'Exhala por la boca contando 4 segundos', 'Espera vacío contando 4 segundos', 'Repite el ciclo 5 veces'], en: ['Sit up straight and close your eyes', 'Inhale through your nose for 4 counts', 'Hold your breath for 4 counts', 'Exhale through your mouth for 4 counts', 'Hold empty for 4 counts', 'Repeat the cycle 5 times'] } },
  { id: 'belly-breathing', name: { es: 'Respiración diafragmática', en: 'Belly breathing' }, description: { es: 'Activa el sistema parasimpático y reduce el cortisol acumulado.', en: 'Activates the parasympathetic system and reduces accumulated cortisol.' }, duration: 90, category: 'breathing', cues: { es: ['Pon una mano en el pecho y otra en el abdomen', 'Inhala lentamente: el abdomen sube, el pecho casi no se mueve', 'Exhala vaciando el abdomen primero', 'Mantén el ritmo de 5 segundos de entrada y 5 de salida', 'Continúa 6 ciclos completos'], en: ['Place one hand on your chest and one on your belly', 'Inhale slowly: your belly rises, your chest barely moves', 'Exhale emptying your belly first', 'Keep a rhythm of 5 seconds in and 5 seconds out', 'Continue for 6 full cycles'] } },
  { id: '478-breathing', name: { es: 'Respiración 4-7-8', en: '4-7-8 breathing' }, description: { es: 'Reduce la ansiedad rápidamente y prepara el sistema nervioso para la siguiente sesión.', en: 'Quickly reduces anxiety and prepares your nervous system for the next session.' }, duration: 90, category: 'breathing', cues: { es: ['Coloca la punta de la lengua detrás de los dientes superiores', 'Inhala por la nariz contando 4', 'Retén el aire contando 7', 'Exhala completamente por la boca contando 8', 'Repite el ciclo 4 veces'], en: ['Place the tip of your tongue behind your upper front teeth', 'Inhale through your nose for a count of 4', 'Hold your breath for a count of 7', 'Exhale completely through your mouth for a count of 8', 'Repeat the cycle 4 times'] } },
  { id: 'alternate-nostril', name: { es: 'Respiración alterna', en: 'Alternate nostril breathing' }, description: { es: 'Equilibra los hemisferios cerebrales y mejora la claridad mental.', en: 'Balances brain hemispheres and improves mental clarity.' }, duration: 120, category: 'breathing', cues: { es: ['Siéntate cómodo con la mano derecha lista', 'Cierra la fosa nasal derecha con el pulgar e inhala por la izquierda', 'Cierra ambas fosas y retén 2 segundos', 'Abre la fosa derecha y exhala por ella', 'Inhala por la derecha, cierra y exhala por la izquierda', 'Esto es 1 ciclo. Haz 5 ciclos completos'], en: ['Sit comfortably with your right hand ready', 'Close your right nostril with your thumb and inhale through the left', 'Close both nostrils and hold for 2 seconds', 'Open the right nostril and exhale through it', 'Inhale through the right, close, and exhale through the left', 'This is 1 cycle. Do 5 full cycles'] } },
  { id: 'pursed-lip-breathing', name: { es: 'Respiración con labios fruncidos', en: 'Pursed lip breathing' }, description: { es: 'Reduce la frecuencia respiratoria y calma el sistema nervioso en menos de 2 minutos.', en: 'Reduces breathing rate and calms the nervous system in under 2 minutes.' }, duration: 90, category: 'breathing', cues: { es: ['Relaja los hombros y el cuello completamente', 'Inhala por la nariz durante 2 segundos', 'Frunce los labios como si fueras a silbar', 'Exhala lentamente por los labios fruncidos durante 4 segundos', 'El aire debe salir lento y constante, no de golpe', 'Repite durante 8 ciclos completos'], en: ['Completely relax your shoulders and neck', 'Inhale through your nose for 2 seconds', 'Pucker your lips as if you were about to whistle', 'Exhale slowly through pursed lips for 4 seconds', 'The air should come out slow and steady, not in a rush', 'Repeat for 8 full cycles'] } },
  { id: 'coherent-breathing', name: { es: 'Respiración coherente 5-5', en: 'Coherent breathing 5-5' }, description: { es: 'El ritmo respiratorio con más evidencia científica para reducir cortisol y mejorar el foco.', en: 'The breathing rhythm with the most scientific evidence for reducing cortisol and improving focus.' }, duration: 120, category: 'breathing', cues: { es: ['Siéntate derecho con los pies en el suelo', 'Inhala suavemente por la nariz durante exactamente 5 segundos', 'Exhala suavemente por la nariz durante exactamente 5 segundos', 'No hay pausa entre inhalar y exhalar, es un flujo continuo', 'Mantén este ritmo durante 2 minutos completos'], en: ['Sit up straight with feet flat on the floor', 'Inhale gently through your nose for exactly 5 seconds', 'Exhale gently through your nose for exactly 5 seconds', 'There is no pause between inhale and exhale — it is a continuous flow', 'Maintain this rhythm for 2 full minutes'] } },
  { id: 'physiological-sigh', name: { es: 'Suspiro fisiológico', en: 'Physiological sigh' }, description: { es: 'Técnica validada por Stanford para resetear el estrés en menos de 30 segundos.', en: 'Stanford-validated technique to reset stress in under 30 seconds.' }, duration: 60, category: 'breathing', cues: { es: ['Inhala profundo por la nariz llenando los pulmones', 'Sin exhalar, da una segunda inhalación corta y rápida por la nariz', 'Ahora exhala todo el aire lentamente por la boca hasta vaciarte', 'Esa doble inhalación es la clave: reabre los alvéolos colapsados', 'Repite 3-5 veces y notarás la calma casi inmediatamente'], en: ['Inhale deeply through your nose filling your lungs', 'Without exhaling, take a second short sharp inhale through your nose', 'Now exhale all the air slowly through your mouth until completely empty', 'That double inhale is the key: it reopens collapsed alveoli', 'Repeat 3-5 times and you will feel calm almost immediately'] } },
  { id: 'resonance-breathing', name: { es: 'Respiración de resonancia', en: 'Resonance breathing' }, description: { es: 'Sincroniza el ritmo cardíaco con la respiración para máxima recuperación del sistema nervioso.', en: 'Syncs heart rhythm with breathing for maximum nervous system recovery.' }, duration: 120, category: 'breathing', cues: { es: ['Pon una mano en el pecho y siente cómo se mueve', 'Inhala durante 5.5 segundos sintiendo el pecho expandirse', 'Exhala durante 5.5 segundos sintiendo el pecho hundirse', 'Concéntrate en la sensación física, no en contar', 'Mantén este ritmo durante 2 minutos con los ojos cerrados'], en: ['Place one hand on your chest and feel it move', 'Inhale for 5.5 seconds feeling your chest expand', 'Exhale for 5.5 seconds feeling your chest fall', 'Focus on the physical sensation, not on counting', 'Maintain this rhythm for 2 minutes with eyes closed'] } },
  { id: 'eye-palming', name: { es: 'Palming ocular', en: 'Eye palming' }, description: { es: 'Descansa profundamente los músculos oculares fatigados por la pantalla.', en: 'Deeply rests the eye muscles fatigued by screen time.' }, duration: 60, category: 'eyes', cues: { es: ['Frota las palmas de las manos hasta calentarlas', 'Cierra los ojos y cúbrelos con las palmas ahuecadas', 'No presiones los globos oculares, solo cubre con calor', 'Respira profundo y relaja la mandíbula', 'Permanece así 45 segundos en oscuridad completa'], en: ['Rub your palms together until they are warm', 'Close your eyes and cover them with your cupped palms', "Don't press on your eyeballs, just cover them with warmth", 'Breathe deeply and relax your jaw', 'Stay for 45 seconds in complete darkness'] } },
  { id: 'eye-20-20-20', name: { es: 'Regla 20-20-20', en: '20-20-20 rule' }, description: { es: 'El método clínico más efectivo para reducir la fatiga visual digital.', en: 'The most effective clinical method to reduce digital eye strain.' }, duration: 60, category: 'eyes', cues: { es: ['Aparta la vista de la pantalla completamente', 'Enfoca un punto a más de 6 metros de distancia', 'Puede ser una ventana, un árbol, un edificio al fondo', 'Mantén el foco durante 20 segundos sin parpadear mucho', 'Luego parpadea rápido 10 veces para rehidratar'], en: ['Look away from your screen completely', 'Focus on a point more than 6 meters (20 feet) away', 'It can be a window, a tree, a building in the distance', 'Hold focus for 20 seconds without blinking too much', 'Then blink rapidly 10 times to rehydrate your eyes'] } },
  { id: 'eye-figure-eight', name: { es: 'Figura de ocho ocular', en: 'Eye figure eight' }, description: { es: 'Ejercita los músculos extraoculares y mejora la coordinación visual.', en: 'Exercises the extraocular muscles and improves visual coordination.' }, duration: 45, category: 'eyes', cues: { es: ['Enfoca un punto en la pared a unos 3 metros', 'Traza mentalmente una figura de 8 horizontal con los ojos', 'Mueve solo los ojos, no la cabeza', 'Haz 5 figuras en un sentido y 5 en el contrario', 'Termina mirando al frente y parpadeando suavemente'], en: ['Focus on a point on the wall about 3 meters away', 'Mentally trace a horizontal figure-8 with your eyes', 'Move only your eyes, not your head', 'Do 5 figures in one direction and 5 in the other', 'Finish by looking straight ahead and blinking gently'] } },
  { id: 'near-far-focus', name: { es: 'Enfoque cercano-lejano', en: 'Near-far focus' }, description: { es: 'Ejercita la acomodación ocular que se atrofia con el uso de pantallas.', en: 'Exercises ocular accommodation that atrophies with screen use.' }, duration: 60, category: 'eyes', cues: { es: ['Extiende el pulgar a la distancia del brazo', 'Enfoca el pulgar durante 3 segundos', 'Cambia el foco a algo lejano por 3 segundos', 'Alterna entre cerca y lejos sin mover la cabeza', 'Repite 10 ciclos completos'], en: ["Extend your thumb at arm's length", 'Focus on your thumb for 3 seconds', 'Shift focus to something far away for 3 seconds', 'Alternate between near and far without moving your head', 'Repeat for 10 full cycles'] } },
  { id: 'eye-circles', name: { es: 'Círculos oculares', en: 'Eye circles' }, description: { es: 'Moviliza todos los músculos del ojo en un ejercicio completo.', en: 'Mobilizes all eye muscles in one complete exercise.' }, duration: 45, category: 'eyes', cues: { es: ['Cierra los ojos suavemente', 'Mueve los globos oculares hacia arriba', 'Rota lentamente en sentido horario formando un círculo grande', 'Haz 5 círculos completos', 'Invierte la dirección y haz 5 más'], en: ['Close your eyes gently', 'Move your eyeballs upward', 'Rotate slowly clockwise in a large circle', 'Do 5 full circles', 'Reverse direction and do 5 more'] } },
  { id: 'blink-reset', name: { es: 'Reset de parpadeo', en: 'Blink reset' }, description: { es: 'Estimula la producción de lágrimas y alivia la sequedad ocular causada por las pantallas.', en: 'Stimulates tear production and relieves dry eyes caused by screen use.' }, duration: 45, category: 'eyes', cues: { es: ['Aparta la vista de la pantalla completamente', 'Cierra los ojos con suavidad y apriétalos 3 segundos', 'Ábrelos de golpe poniendo cara de sorpresa', 'Parpadea rápido 10 veces de forma natural', 'Repite el ciclo cierre-apertura 5 veces seguidas'], en: ['Look completely away from your screen', 'Close your eyes gently and squeeze them shut for 3 seconds', 'Open them wide with a surprised expression', 'Blink rapidly 10 times in a natural rhythm', 'Repeat the close-open cycle 5 times in a row'] } },
]
```

---

### `src/lib/tokenbreak.ts`

```typescript
import { exercises, type Exercise, type Category, type Lang } from '../data/exercises'

export type TimeOption = 5 | 15 | 30
export type { Lang }

export function generateRoutine(minutes: TimeOption): Exercise[] {
  const totalSeconds = minutes * 60
  const pool = [...exercises]
  const routine: Exercise[] = []
  let accumulated = 0
  let lastCategory: Category | null = null

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }

  for (const exercise of pool) {
    if (accumulated >= totalSeconds) break
    if (exercise.category === lastCategory) continue
    routine.push(exercise)
    accumulated += exercise.duration
    lastCategory = exercise.category
  }

  return routine
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return s > 0 ? `${m}m ${s}s` : `${m}m`
}

export function totalDuration(routine: Exercise[]): number {
  return routine.reduce((sum, ex) => sum + ex.duration, 0)
}
```

---

### `src/components/TokenBreak.tsx`

Use the accent color the user chose (CSS variable `--accent`). The component receives a `lang` prop of type `Lang`. All inline styles must reference the user's chosen colors. Generate this component with clean inline styles, bilingual UI (ES/EN), and three screens: selector, routine, done.

The component logic:
- Selector screen: 3 buttons for 5 / 15 / 30 minutes
- Routine screen: progress bar, exercise card with category badge, name, description, duration, numbered cues, next button
- Done screen: checkmark icon, title, text, new routine button

---

### `src/App.tsx`

Wrap `TokenBreak` with:
- A minimal header with the app name "TokenBreak" and a language toggle button (EN / ES)
- A hero section with a one-line title and subtitle explaining what the app does
- A footer with attribution (use the URL the user chose, or omit if none)

---

### `src/index.css`

Define CSS variables for theming:
```css
:root {
  --accent: [USER_CHOSEN_COLOR];
  --accent-hover: [SLIGHTLY_DARKER];
  --bg: #0d0d0d;
  --surface: #141414;
  --surface-2: #1a1a1a;
  --border: #2a2a2a;
  --text: #e8e8e8;
  --text-muted: #a0a0a0;
  --font: [USER_CHOSEN_FONT], system-ui, sans-serif;
}
```

---

### `package.json`

```json
{
  "name": "tokenbreak",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "typescript": "^5.5.3",
    "vite": "^5.3.4"
  }
}
```

---

### `vite.config.ts`

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({ plugins: [react()] })
```

---

### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true
  },
  "include": ["src"]
}
```

---

### `index.html`

Standard Vite HTML entry point. Include a Google Fonts link for the user's chosen font. Title: "TokenBreak — Move while Claude resets".

---

After generating all files, tell the user to run:
```bash
npm install && npm run dev
```

The app will be available at `http://localhost:5173`.
