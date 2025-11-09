import React from 'react';
import { User, Activity, Star, Shield, Crown } from 'lucide-react';

export default function Badge({ vitality, is_admin }){
  if (is_admin) return (<span className="inline-flex items-center px-2 py-1 rounded bg-purple-600 text-white text-xs"><Shield className="w-4 h-4 mr-1"/> 管理员</span>);
  const v = vitality || 0;
  let label='初学者', cls='bg-gray-200 text-gray-800', Icon=User;
  if (v<=100){ label='初学者'; cls='bg-gray-200 text-gray-800'; Icon=User;}
  else if (v<=200){ label='参与者'; cls='bg-blue-100 text-blue-800'; Icon=Activity;}
  else if (v<=300){ label='活跃者'; cls='bg-green-100 text-green-800'; Icon=Star;}
  else if (v<=400){ label='贡献者'; cls='bg-yellow-100 text-yellow-800'; Icon=Star;}
  else if (v<=500){ label='奉献者'; cls='bg-orange-100 text-orange-800'; Icon=Star;}
  else if (v<=600){ label='狂热者'; cls='bg-red-100 text-red-800'; Icon=Crown;}
  else { label='热爱者'; cls='bg-gradient-to-r from-pink-500 to-yellow-400 text-white'; Icon=Crown; }
  return (<span className={`inline-flex items-center px-2 py-1 rounded text-xs ${cls}`}><Icon className="w-4 h-4 mr-1"/> {label}</span>);
}
