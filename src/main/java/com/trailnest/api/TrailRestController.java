package com.trailnest.api;

import com.trailnest.api.dto.TrailDto;
import com.trailnest.api.mapper.ApiDtoMapper;
import com.trailnest.entity.Trail;
import com.trailnest.exception.ResourceNotFoundException;
import com.trailnest.repository.TrailRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/trails")
public class TrailRestController {

    private final TrailRepository trailRepository;
    private final ApiDtoMapper mapper;

    public TrailRestController(TrailRepository trailRepository, ApiDtoMapper mapper) {
        this.trailRepository = trailRepository;
        this.mapper = mapper;
    }

    @GetMapping
    public List<TrailDto> list(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String difficulty) {
        List<Trail> trails = trailRepository
                .findAll(PageRequest.of(0, 100, Sort.by("name")))
                .getContent();

        return trails.stream()
                .map(mapper::toTrailDto)
                .filter(dto -> matchesSearch(dto, search))
                .filter(dto -> matchesDifficulty(dto, difficulty))
                .toList();
    }

    @GetMapping("/{id}")
    public TrailDto getById(@PathVariable Long id) {
        Trail trail = trailRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Traseul cu id " + id + " nu există"));
        return mapper.toTrailDto(trail);
    }

    private boolean matchesSearch(TrailDto dto, String search) {
        if (search == null || search.isBlank()) {
            return true;
        }
        String q = search.toLowerCase();
        return dto.title().toLowerCase().contains(q)
                || dto.location().toLowerCase().contains(q)
                || dto.region().toLowerCase().contains(q);
    }

    private boolean matchesDifficulty(TrailDto dto, String difficulty) {
        if (difficulty == null || difficulty.isBlank()) {
            return true;
        }
        return dto.difficulty().equalsIgnoreCase(difficulty);
    }
}
