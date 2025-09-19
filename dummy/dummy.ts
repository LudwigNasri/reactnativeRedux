export type User = {
    id: number;
    username: string;
    password: string;
    fullName: string;
    email: string;
  };
  
  export const users: User[] = [
    {
      id: 1,
      username: "ludwig",
      password: "1234",
      fullName: "Ludwig Etengani",
      email: "ludwig@example.com",
    },
    {
      id: 2,
      username: "anna",
      password: "password",
      fullName: "Anna Karlsson",
      email: "anna@example.com",
    },
    {
      id: 3,
      username: "john",
      password: "qwerty",
      fullName: "John Doe",
      email: "john@example.com",
    },
  ];
  