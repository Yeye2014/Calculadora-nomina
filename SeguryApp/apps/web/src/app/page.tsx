import { hello } from '@seguryapp/core';

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <h1>SeguryApp</h1>
      <p>SG-SST en la nube (MVP local)</p>
      <p>Core: {hello()}</p>
    </main>
  );
}
