import { ReadNext, Start } from "@/components/invest/sections";

export default function InvestNotFound() {
  return (
    <>
      <div className="title">
        <h1>That page is not here</h1>
        <p>The address may have changed, or the property may have been taken down.</p>
      </div>
      <ReadNext pages={["/listings", "/services", "/markets", "/contact"]} title="Try one of these" />
      <Start />
    </>
  );
}
