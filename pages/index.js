import Head from 'next/head';
import CatNinjaShowcase from '../components/CatNinjaShowcase';

export default function Home() {
  return (
    <>
      <Head>
        <title>Ниндзя кот</title>
        <meta
          name="description"
          content="Белый кот-нудзя танцует и показывает молниеносные движения"
        />
      </Head>
      <CatNinjaShowcase />
    </>
  );
}
