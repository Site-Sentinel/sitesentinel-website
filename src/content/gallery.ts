import { z } from 'zod';
import { imageSchema } from './schema.ts';

const text = z.string().min(1);
const gallerySchema = z.object({
  title: text.max(65),
  description: text.max(160),
  eyebrow: text,
  heading: text,
  lead: text,
  editingNote: text,
  viewLabel: text,
  images: z
    .array(
      imageSchema.extend({
        title: text,
        width: z.number().int().positive(),
        height: z.number().int().positive(),
      }),
    )
    .min(1),
});

export const gallery = gallerySchema.parse({
  title: 'Image Gallery | Site Sentinel',
  description: 'Explore Site Sentinel containerised access units and freestanding turnstiles.',
  eyebrow: 'Site access systems',
  heading: 'Image gallery',
  lead: 'Explore Site Sentinel containerised entrances, exits and freestanding turnstiles.',
  editingNote:
    'The first four images have been digitally edited to remove surrounding objects and adjust pavement and lighting. Some photos have also been retouched to remove people, signage, timber rails and glare. The blanking cover in the switchboard photo was added digitally.',
  viewLabel: 'View full-size image',
  images: [
    {
      src: '/images/gallery/freestanding-turnstiles-cleaned.jpg',
      alt: 'Two galvanised full-height freestanding turnstiles with access readers and a central pedestrian gate at a construction site.',
      width: 1666,
      height: 944,
      title: 'Site Sentinel Freestanding Turnstiles',
    },
    {
      src: '/images/gallery/container-entrance-open.jpg',
      alt: 'Site Sentinel container entrance with open shutters and stainless steel turnstiles.',
      width: 1920,
      height: 770,
      title: 'SSA Customised Modular Containers - Entry',
    },
    {
      src: '/images/gallery/container-exit.jpg',
      alt: 'Site Sentinel container exit with stainless steel turnstiles and yellow access ramps.',
      width: 1920,
      height: 674,
      title: 'SSA Customised Modular Containers - Exit',
    },
    {
      src: '/images/gallery/container-entrance-closed.jpg',
      alt: 'Site Sentinel container entrance with both roller shutters closed.',
      width: 1899,
      height: 828,
      title: 'SSA Customised Modular Container - Secured',
    },
    {
      src: '/images/gallery/container-open-front.jpg',
      alt: 'Front view of a Site Sentinel container with twin full-height turnstiles and a pedestrian gate.',
      width: 1448,
      height: 1086,
      title: 'Open Container Entrance',
    },
    {
      src: '/images/gallery/container-shutter-retouched.jpg',
      alt: 'The roller shutter covers the container entrance beside the Site Sentinel sign.',
      width: 1448,
      height: 1086,
      title: 'Closed Roller Shutter',
    },
    {
      src: '/images/gallery/turnstile-side-retouched.jpg',
      alt: 'Side view of the turnstiles and the chequer plate floor beneath the raised shutter.',
      width: 1448,
      height: 1086,
      title: 'Turnstiles Viewed from the Side',
    },
    {
      src: '/images/gallery/turnstile-interior-retouched.jpg',
      alt: 'Two turnstiles with red indicator lights and a pedestrian gate on the left, viewed from inside.',
      width: 1448,
      height: 1086,
      title: 'Turnstiles and Pedestrian Gate',
    },
    {
      src: '/images/gallery/turnstile-approach-retouched.jpg',
      alt: 'Angled view of the turnstiles and the adjacent white door.',
      width: 1448,
      height: 1086,
      title: 'Approach to the Turnstiles',
    },
    {
      src: '/images/gallery/keypad-door.jpg',
      alt: 'A white door beside the pedestrian gate with a keypad on the right and an emergency release on the left.',
      width: 1075,
      height: 1800,
      title: 'Keypad Access Door',
    },
    {
      src: '/images/gallery/equipment-bay.jpg',
      alt: 'Open container doors reveal a battery box and wall-mounted electrical equipment beside an internal door.',
      width: 1350,
      height: 1800,
      title: 'Container Equipment Bay',
    },
    {
      src: '/images/gallery/switchboard-retouched.jpg',
      alt: 'Close-up of labelled circuit breakers for the mains, lighting, power outlets and turnstiles.',
      width: 1800,
      height: 1350,
      title: 'Electrical Switchboard',
    },
  ],
});
