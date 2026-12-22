import { NextPage, Start, TextPage } from "@/components/capital/sections";
import { pages } from "@/lib/capital-pages";

export default function CapitalNotFound() {
  return (
    <>
      <TextPage title="That page is not here">
        <p>The address may have changed. You can start again from either side.</p>
      </TextPage>
      <Start />
      <NextPage page={pages.deals} />
    </>
  );
}
