import { type PrimitiveAtom, useAtom } from "jotai";


const useAtomSeeder = <T,>(atom: PrimitiveAtom<T>, value: T): T => {
  const [atomState, setAtomState] = useAtom(atom);

  if (atomState == undefined) {
    setAtomState(value);
  }

  return atomState;
};

export default useAtomSeeder;
