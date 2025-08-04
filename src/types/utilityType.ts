export type Filter = {
  status?: string;
  species?: string;
  gender?: string;
};

export type FilterBarProps = {
  filter: Filter;
  onChange: (filter: Filter) => void;
};
