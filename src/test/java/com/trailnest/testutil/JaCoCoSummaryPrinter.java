package com.trailnest.testutil;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class JaCoCoSummaryPrinter {

    private static final Pattern PACKAGE_BLOCK = Pattern.compile(
            "<package name=\"com/trailnest/service\">([\\s\\S]*?)</package>");
    private static final Pattern LINE_COUNTER = Pattern.compile(
            "<counter type=\"LINE\" missed=\"(\\d+)\" covered=\"(\\d+)\"");

    private JaCoCoSummaryPrinter() {
    }

    public static void main(String[] args) throws Exception {
        double minimum = args.length > 0 ? Double.parseDouble(args[0]) : 0.70;
        Path xmlPath = Path.of("target", "site", "jacoco", "jacoco.xml");

        if (!Files.exists(xmlPath)) {
            System.err.println("Nu exista raport JaCoCo. Ruleaza mai intai: mvn test");
            System.exit(1);
        }

        String xml = Files.readString(xmlPath);
        Matcher packageMatcher = PACKAGE_BLOCK.matcher(xml);
        if (!packageMatcher.find()) {
            System.err.println("Pachetul com.trailnest.service nu a fost gasit in raport.");
            System.exit(1);
        }

        Matcher counterMatcher = LINE_COUNTER.matcher(packageMatcher.group(1));
        int missed = 0;
        int covered = 0;
        while (counterMatcher.find()) {
            missed = Integer.parseInt(counterMatcher.group(1));
            covered = Integer.parseInt(counterMatcher.group(2));
        }

        if (missed + covered == 0) {
            System.err.println("Nu s-au gasit contoare LINE pentru com.trailnest.service.");
            System.exit(1);
        }

        double ratio = (double) covered / (missed + covered);
        double percent = ratio * 100;
        boolean pass = ratio >= minimum;

        System.out.println();
        System.out.println("=== JaCoCo Coverage ===");
        System.out.printf(
                "Service layer (com.trailnest.service): %.1f%% linii acoperite (%d/%d)%n",
                percent, covered, missed + covered);
        System.out.println("Raport HTML: target/site/jacoco/index.html");
        System.out.println();

        System.exit(pass ? 0 : 1);
    }
}
