import java.util.Scanner;

public class u1{
    private int id;
    private String name;
    private String email;
    private String password;

    public int getID() {
        return id;
    }

    public void setID(int id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
    
    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        u1 user = new u1();

        System.out.print("Enter ID: ");
        user.setID(sc.nextInt());
        sc.nextLine(); // consume newline

        System.out.print("Enter Name: ");
        user.setName(sc.nextLine());

        System.out.print("Enter Email: ");
        user.setEmail(sc.nextLine());

        System.out.print("Enter Password: ");
        user.setPassword(sc.nextLine());

        System.out.println("\n--- User Details ---");
        System.out.println("ID: " + user.getID());
        System.out.println("Name: " + user.getName());
        System.out.println("Email: " + user.getEmail());
        System.out.println("Password: " + user.getPassword());

        sc.close();
    }
}