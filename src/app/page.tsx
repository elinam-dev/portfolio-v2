import { Blocks } from "@/components/Blocks";
import { blocks } from "@/content/site";

export default function Home() {
  return (
    <main>
      <Blocks blocks={blocks} />
    </main>
  );
}
