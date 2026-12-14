import AppActionButton from './AppActionButton';

export default function AppCalculationHistory({ history, onRestore }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Lp.</th>
          <th>Działanie</th>
          <th>Wynik</th>
          <th>Akcja</th>
        </tr>
      </thead>
      <tbody>
        {history.map((item, index) => (
          <tr key={item.id}>
            <td>{index + 1}</td>
            <td>{item.a} {item.symbol} {item.b}</td>
            <td>{item.result}</td>
            <td>
              <AppActionButton label="Przywróć" onClick={() => onRestore(index)} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}