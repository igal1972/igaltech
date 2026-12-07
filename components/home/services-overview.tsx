import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { services } from "@/lib/services"

export function ServicesOverview() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="max-w-2xl">
        <h2 className="text-balance font-heading text-3xl font-bold text-foreground md:text-4xl">
          שירותי מחשוב, רשתות ואבטחת מידע לעסקים
        </h2>
        <p className="mt-4 text-pretty text-muted-foreground">
          כל פתרונות המחשוב והתקשורת לעסק ולבית תחת קורת גג אחת — מניהול רשת והתקנת שרתים ועד מצלמות אבטחה וגיבוי בענן. בחרו תחום לפרטים מלאים.
        </p>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {services.map((service) => (
          <Link key={service.slug} href={`/services/${service.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card text-card-foreground transition-colors hover:border-primary/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
            <div className="relative aspect-[2.4/1] overflow-hidden">
              <Image src={service.image} alt="" fill sizes="(min-width: 1152px) 550px, (min-width: 640px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-heading text-xl font-bold">{service.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted-foreground">{service.short}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-medium text-primary">לפרטים נוספים <ArrowLeft className="size-4" aria-hidden="true" /></span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
