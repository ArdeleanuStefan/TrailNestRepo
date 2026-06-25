package com.trailnest.config;

import com.trailnest.entity.*;
import com.trailnest.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@Configuration
@Profile("dev")
public class DataInitializer {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    @Bean
    CommandLineRunner seedData(UserRepository userRepository,
                               RegionRepository regionRepository,
                               CategoryRepository categoryRepository,
                               TrailRepository trailRepository,
                               GlampingRepository glampingRepository,
                               ReviewRepository reviewRepository,
                               BookingRepository bookingRepository,
                               PasswordEncoder passwordEncoder) {
        return args -> {
            refreshDemoMedia(trailRepository, glampingRepository);

            if (userRepository.count() > 0) {
                return;
            }

            log.info("Inițializare date demo...");

            User admin = new User();
            admin.setUsername("admin");
            admin.setEmail("admin@trailnest.ro");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRoles(Set.of(Role.ADMIN, Role.USER));
            admin.setEnabled(true);

            UserProfile adminProfile = new UserProfile();
            adminProfile.setBio("Administrator TrailNest");
            adminProfile.setCity("București");
            admin.setProfile(adminProfile);
            admin = userRepository.save(admin);

            User user = new User();
            user.setUsername("user");
            user.setEmail("user@trailnest.ro");
            user.setPassword(passwordEncoder.encode("user123"));
            user.setRoles(Set.of(Role.USER));
            user.setEnabled(true);

            UserProfile userProfile = new UserProfile();
            userProfile.setBio("Pasionat de drumeții montane");
            userProfile.setCity("Brașov");
            userProfile.setPhone("+40722111222");
            user.setProfile(userProfile);
            user = userRepository.save(user);

            Region bucegiRegion = new Region();
            bucegiRegion.setName("Bucegi");
            bucegiRegion.setDescription("Munții Bucegi");
            bucegiRegion = regionRepository.save(bucegiRegion);

            Region apuseni = new Region();
            apuseni.setName("Apuseni");
            apuseni.setDescription("Munții Apuseni");
            apuseni = regionRepository.save(apuseni);

            Category alpin = new Category();
            alpin.setName("alpin");
            alpin.setDescription("Trasee alpine");
            alpin = categoryRepository.save(alpin);

            Category panoramic = new Category();
            panoramic.setName("panorame");
            panoramic.setDescription("Vedere panoramică");
            panoramic = categoryRepository.save(panoramic);

            Category bucle = new Category();
            bucle.setName("bucle");
            bucle.setDescription("Trasee circulare");
            bucle = categoryRepository.save(bucle);

            Trail bucegi = new Trail();
            bucegi.setName("Creasta Morii — Bucegi");
            bucegi.setDescription(
                    "Traseu clasic în Munții Bucegi, cu panorame spre Piatra Arsă și Valea Ialomiței. Poteci bine marcate.");
            bucegi.setDifficulty(Difficulty.MEDIU);
            bucegi.setLengthKm(12.4);
            bucegi.setDurationHours(4);
            bucegi.setDurationMinutes(270);
            bucegi.setElevationGainM(680);
            bucegi.setLocation("Sinaia, Prahova");
            bucegi.setLatitude(45.411);
            bucegi.setLongitude(25.537);
            bucegi.setCrowdLevel(CrowdLevel.HIGH);
            bucegi.setImageUrls(List.of(
                    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80"
            ));
            bucegi.setRegion(bucegiRegion);
            bucegi.setCategories(Set.of(alpin, panoramic, bucle));
            bucegi = trailRepository.save(bucegi);

            Trail apuseniTrail = new Trail();
            apuseniTrail.setName("Cheile Galbenei — Padiș");
            apuseniTrail.setDescription(
                    "Plimbare prin pădurea de fag din Apuseni până la chei și cascade. Ideal pentru familii.");
            apuseniTrail.setDifficulty(Difficulty.USOR);
            apuseniTrail.setLengthKm(5.8);
            apuseniTrail.setDurationHours(2);
            apuseniTrail.setDurationMinutes(135);
            apuseniTrail.setElevationGainM(120);
            apuseniTrail.setLocation("Padiș, Bihor");
            apuseniTrail.setLatitude(46.553);
            apuseniTrail.setLongitude(22.817);
            apuseniTrail.setCrowdLevel(CrowdLevel.MODERATE);
            apuseniTrail.setImageUrls(List.of(
                    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80",
                    "https://images.unsplash.com/photo-1518495973542-9faed542ead0?w=1200&q=80"
            ));
            apuseniTrail.setRegion(apuseni);
            apuseniTrail.setCategories(Set.of(panoramic));
            apuseniTrail = trailRepository.save(apuseniTrail);

            user.getFavoriteTrails().add(bucegi);
            userRepository.save(user);

            Glamping cabana = new Glamping();
            cabana.setName("Domuri Bucegi — Refugiu Verde");
            cabana.setDescription(
                    "Domuri geodezice la poalele Bucegilor, cu vedere spre creste. Ciubăr privat și terasă.");
            cabana.setPricePerNight(new BigDecimal("520.00"));
            cabana.setCapacity(4);
            cabana.setLocation("Bușteni, Prahova");
            cabana.setLatitude(45.405);
            cabana.setLongitude(25.542);
            cabana.setAmenities(Set.of("Wi-Fi", "Ciubăr", "Bucătărie", "Foc de tabără", "Vedere munte"));
            cabana.setImageUrls(Set.of(
                    "https://images.unsplash.com/photo-1478131143081-80f7f84b84e7?w=800&q=80",
                    "https://images.unsplash.com/photo-1449158743715-e967b676d9b8?w=800&q=80"
            ));
            cabana.setRegion(bucegiRegion);
            cabana.setNearbyTrails(Set.of(bucegi));
            cabana = glampingRepository.save(cabana);

            Review review = new Review();
            review.setRating(5);
            review.setComment("Vedere spectaculoasă! Plecați devreme pentru a evita aglomerația din weekend.");
            review.setReviewDate(LocalDate.now().minusDays(3));
            review.setUser(user);
            review.setTrail(bucegi);
            reviewRepository.save(review);

            Booking booking = new Booking();
            booking.setCheckIn(LocalDate.now().plusDays(10));
            booking.setCheckOut(LocalDate.now().plusDays(13));
            booking.setGuests(2);
            booking.setTotalPrice(new BigDecimal("1050.00"));
            booking.setStatus(BookingStatus.CONFIRMED);
            booking.setUser(user);
            booking.setGlamping(cabana);
            bookingRepository.save(booking);

            log.info("Date demo încărcate. Conturi: admin/admin123, user/user123");
        };
    }

    private void refreshDemoMedia(TrailRepository trailRepository, GlampingRepository glampingRepository) {
        trailRepository.findByName("Creasta Morii — Bucegi").ifPresent(trail -> {
            trail.setImageUrls(List.of(
                    "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80"
            ));
            trailRepository.save(trail);
        });
        trailRepository.findByName("Cheile Galbenei — Padiș").ifPresent(trail -> {
            trail.setImageUrls(List.of(
                    "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80",
                    "https://images.unsplash.com/photo-1518495973542-9faed542ead0?w=1200&q=80"
            ));
            trailRepository.save(trail);
        });
        glampingRepository.findByName("Domuri Bucegi — Refugiu Verde").ifPresent(glamping -> {
            glamping.setImageUrls(Set.of(
                    "https://images.unsplash.com/photo-1478131143081-80f7f84b84e7?w=800&q=80",
                    "https://images.unsplash.com/photo-1449158743715-e967b676d9b8?w=800&q=80"
            ));
            glampingRepository.save(glamping);
        });
    }
}
