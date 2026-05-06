interface Imprimivel {
    void imprimir();
}

class Relatorio implements Imprimivel {
    public void imprimir() {
        System.out.println("Imprimindo relatorio");
    }
}

class Recibo implements Imprimivel {
    public void imprimir() {
        System.out.println("Imprimindo recibo");
    }
}