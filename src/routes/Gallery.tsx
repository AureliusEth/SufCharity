const imageFiles = [
  'IMG-20210422-WA0018.jpg',
  'IMG-20210619-WA0017.jpg',
  'IMG-20210619-WA0018.jpg',
  'IMG-20210619-WA0019.jpg',
  'IMG-20210619-WA0020.jpg',
  'IMG-20210619-WA0021.jpg',
  'IMG-20210619-WA0022.jpg',
  'IMG-20210619-WA0024.jpg',
  'IMG-20210619-WA0025.jpg',
  'IMG-20210619-WA0031.jpg',
  'IMG-20210619-WA0032.jpg',
  'IMG-20210619-WA0036.jpg',
  'IMG-20210619-WA0036_1.jpg',
  'IMG-20210619-WA0037.jpg',
  'IMG-20210619-WA0037_1.jpg',
  'PHOTO-2021-12-29-16-31-15.jpg',
  'PHOTO-2021-12-29-16-31-15_1.jpg',
  'PHOTO-2021-12-29-16-32-32.jpg',
  'PHOTO-2021-12-29-16-32-32 (1).jpg',
  'PHOTO-2021-12-29-16-34-43.jpg',
  'PHOTO-2021-12-29-16-35-42.jpg',
  'PHOTO-2022-01-13-10-07-44.jpg',
]

export default function Gallery() {
  return (
    <div className="container-page py-12">
      <h1 className="section-title">Gallery</h1>
      <p className="mt-3 section-subtitle">Snapshots from our agriculture and training activities.</p>
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {imageFiles.map((src) => (
          <img key={src} src={`/images/${src}`} alt="SUF program" className="w-full h-40 sm:h-48 md:h-56 object-cover rounded-lg" loading="lazy" />
        ))}
      </div>
    </div>
  )
}



