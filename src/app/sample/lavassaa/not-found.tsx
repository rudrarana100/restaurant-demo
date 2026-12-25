import { VStack } from "@astryxdesign/core/Stack";
import { Footer } from "@/components/lavassaa/footer";
import { SiteLink } from "@/components/lavassaa/shell";
import { HOME, column, primary } from "@/components/lavassaa/styles";

export default function NotFound() {
  return (
    <>
      <main>
        <section aria-labelledby="missing-title" data-tone="dark" className="flex min-h-[80svh] items-center pt-20">
          <VStack align="start" className={`${column} gap-6`}>
            <h1 id="missing-title" className="display royal type-1">Nothing is served here</h1>
            <p className="max-w-[40ch] text-base leading-relaxed text-mute">This page is not part of the site. The menu is a good place to start again.</p>
            <SiteLink href={`${HOME}/menu`} label="Menu" className={primary}>See the menu</SiteLink>
          </VStack>
        </section>
      </main>
      <Footer />
    </>
  );
}
