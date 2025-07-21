import Image from "next/image"

export default function AboutPage() {
  return (
    <div className="container py-12">
      <h1 className="text-3xl font-bold mb-6">About SAFR+</h1>
      <p className="mb-4">
        SAFR+ is a dynamic team dedicated to providing innovative solutions. We are passionate about leveraging
        technology to create a positive impact.
      </p>
      <p className="mb-4">
        Our team consists of experienced professionals with diverse backgrounds in software development, data science,
        and project management. We are committed to delivering high-quality results and exceeding our clients'
        expectations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-muted">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PHOTO-2025-03-28-09-31-08.jpg-7DCldg9VltlM9xlgDkE5rENQsPGkOa.jpeg"
            alt="SAFR+ Team - Hafizal, Kamal, and Afiq"
            fill
            className="object-cover object-top"
          />
        </div>
        <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-muted">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PHOTO-2025-03-28-09-31-08.jpg-7DCldg9VltlM9xlgDkE5rENQsPGkOa.jpeg"
            alt="SAFR+ Team - Hafizal, Kamal, and Afiq"
            fill
            className="object-cover object-top"
          />
        </div>
        <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-muted">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/PHOTO-2025-03-28-09-31-08.jpg-7DCldg9VltlM9xlgDkE5rENQsPGkOa.jpeg"
            alt="SAFR+ Team - Hafizal, Kamal, and Afiq"
            fill
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  )
}
