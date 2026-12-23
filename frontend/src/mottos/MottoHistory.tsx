import { useMottos } from '../api/api';
import { Link } from 'react-router-dom';
import { ChangeEvent, useState } from 'react';

function MottoHistory() {
  const { data: mottoHistory, isLoading, error } = useMottos();
  const [searchItem, setSearchItem] = useState('');

  const filteredMottos = (mottoHistory ?? []).filter((motto) =>
    motto.name.toLowerCase().includes(searchItem.toLowerCase()),
  );

  const handleInputChange = (input: ChangeEvent<HTMLInputElement>) => {
    setSearchItem(input.target.value);
  };

  return (
    <div id="motto-history">
      <h1 className="mb-8 font-bold text-4xl dark:text-slate-300">Motto history</h1>

      <input
        placeholder="Search mottos..."
        value={searchItem}
        onChange={handleInputChange}
        className="bg-white dark:bg-slate-600 shadow appearance-none border border-gray-300 dark:border-slate-900
        rounded-4xl w-full max-w-lg py-4 px-6 focus:border-blue-400 focus:outline-hidden transition-colors mb-8"
      />

      {isLoading && <div>Loading...</div>}
      {error && <div>Could not load mottos</div>}

      <ul className="flex flex-col space-y-4 bg-blue-100 dark:bg-slate-400 py-4 px-2 rounded-2xl">
        {(filteredMottos ?? []).map((motto) => (
          <li key={motto.partyId} className="m-2">
            <Link
              id={'motto-' + motto.partyId}
              to={'/party/view/' + motto.partyId}
              className="text-lg flex place-items-center space-x-2 hover:bg-gray-100 cursor-pointer bg-white dark:bg-slate-700 dark:hover:bg-slate-600 p-4 rounded-2xl"
            >
              <span className="font-bold mr-2">{motto.name}</span> ({motto.endDate.split('T')[0]})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MottoHistory;
