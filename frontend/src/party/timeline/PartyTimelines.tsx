import { FunctionComponent } from 'react';
import { PartyResponse } from '../../api/api-models';
import { PartyTimeline } from './PartyTimeline';
import { Link } from 'react-router-dom';
import { FaHistory, FaUserGraduate } from 'react-icons/fa';

export const PartyTimelines: FunctionComponent<{ parties: PartyResponse[] }> = ({ parties }) => {
  const yearsSet = new Set(parties.map((party) => new Date(party.endDate).getFullYear()));
  const years = [...yearsSet].sort((a, b) => b - a);

  return (
    <div className="relative flex flex-col space-y-10">
      <div id="motto-history-link" className="absolute right-0">
        <Link to="/mottos" className="hover:opacity-75 cursor-pointer">
          <FaHistory size={20} className="inline mr-1"/>
          <span>Motto history</span>
        </Link>
      </div>
      {years.map((year) => (
        <div key={year}>
          <PartyTimeline year={year} parties={parties} />
        </div>
      ))}
    </div>
  );
};
